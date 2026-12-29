## Problem

**Share one photo between albums, and keep apart what belongs to a single album.**

```text
Input                  Output
11                     yes
photo p1 sea           yes
photo p2 hill          yes
album trip             sea day-two
add trip p1            p1
add trip p2            yes
note trip p2 day-two   p2
show trip              no
front trip
cover trip p2
front trip
add trip p1
```

The note replaces the caption of `p2` in this album. The cover is the first photo until another one is chosen.

## Understand The Problem

- One caption for each photo: a change needs one write.
- A note belongs to the pair of album and photo, a cover to the album.
- Photos are compared as objects. Words may be the same by chance.

> **Note:** A copy of an album is shallow on purpose: new lists, same photos.

## Coming Up With The Solution

### Example 1: a school trip

The photo `bus` with the caption `start` is in `class` and `family`. `family` gives it the note `ravi-waves`. The caption becomes `morning`. `class` shows `morning`, `family` still shows `ravi-waves`. When `family` removes the photo and adds it again, it shows `morning`.

**Why this example?** It shows the shared word, the private word, and how the private one ends.

### Brute force

Store the caption's text in every album and walk through all albums at each change. The photo would have to know its albums, and one that is missed shows old words.

### Optimal

Ask of each fact whose it is. The caption goes into `Photo`. The list, the notes by photo and the chosen cover go into `Album`. `captions()` reads at the moment of the question. `remove` cleans up everything the album knew of the photo.

```text
          0..*          0..*
   Album <>----------------> Photo
   add, remove               caption
   captions                  setCaption
   setCover, cover
   copy      |
             | for each photo in this album
             v
           note (0..1): belongs to the pair,
           not to the photo
```

## Writing The Solution

Make one `Album`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a new caption, O(p) to show an album and the extra space is O(p) for each album.

Common mistake: Copying too much or too little in `copy()`. With new photos the shared caption breaks; with the same list the two albums are really one.

**Put each fact into the object it is about, and copy the list, not the things in it.**
