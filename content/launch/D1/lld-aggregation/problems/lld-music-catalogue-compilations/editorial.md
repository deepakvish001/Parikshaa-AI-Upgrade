## Problem

**Delete artists and albums so that only the things that cannot live on disappear.**

```text
Input               Output
14                  yes
artist mira         yes
artist kabir        yes
album dawn mira     yes
album dusk kabir    yes
track rain dawn     yes
track moon dusk     yes
comp best           yes
include rain best   yes
include moon best   dawn best
albums mira         yes
delartist mira      moon
tracks best         no
has dawn            moon
all
```

Rain was by Mira alone, so it goes, also from the compilation. Moon has its own artist and stays there.

## Understand The Problem

- An own album depends on one artist: it ends with him.
- A track depends on two groups: its artists and the albums that hold it. It lives while neither is empty.
- A compilation only collects. It never ends a track that lives elsewhere.

> **Note:** Ownership here is a rule about life, not about who made whom.

## Coming Up With The Solution

### Example 1: a wedding band's songs

Raju's album has `dhol` with the guest Simi and `naach` without a guest. Both are on the compilation `party`. Raju is deleted: his album goes, `naach` has nobody, `dhol` still has Simi and `party`. Simi is deleted too: `dhol` goes, and the empty `party` with it.

**Why this example?** One track survives the first deletion and falls at the second.

### Brute force

Write each deletion as its own chain of special cases. The artist's version and the album's version then answer the same question twice, and soon differently.

### Optimal

Keep three plain things: albums with an owner or none, tracks with their artists, and the catalogue that holds both. A deletion only cuts links. Then one private clean-up checks every track by the same rule, takes the dead ones off the compilations, and drops a compilation that this made empty. A new kind of deletion would reuse it unchanged.

```text
  Catalogue <#>----- artists, albums, tracks
                     (the only place that ends them)

    Artist <----- 0..1 owner ----- Album
      ^                             <>
      | 1..*                        | 0..*
      +---------- Track <-----------+
        by            on 1..* albums

  owner missing: the album is a compilation
  a Track lives while both 1..* ends hold
```

## Writing The Solution

Make one `Catalogue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a · t) for a deletion and the extra space is O(a · t).

Common mistake: Letting an album delete its tracks as if they were its parts. The compilations then hold tracks that no longer exist, or lose tracks that should stay.

**Cut the links first, then let one rule decide who can still live.**
