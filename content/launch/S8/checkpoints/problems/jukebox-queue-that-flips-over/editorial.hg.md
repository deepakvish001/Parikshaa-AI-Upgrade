## Samasya

**Ulti ho sakne wali gaano ki queue par commands chalao.**

```text
Input    Output
6        8
ADD 5    5
ADD 8    1
NEXT 3
FLIP
PLAY
PLAY
```

Queue 3, 5, 8 banti hai, kyunki `NEXT` 3 ko aage rakhta hai. Flip ise 8, 5, 3 bana deta hai. Dono PLAY 8 aur 5 nikaalte hain.

## Samasya samjho

- `ADD` aur `NEXT` **abhi** ke back aur front par chalte hain, saare flips ke baad.
- `FLIP` kuch report nahi karta.
- Output ki aakhri line bache gaano ki ginti hai.

> **Note:** Doosra flip purana kram wapas le aata hai.

## Hal tak pahuncho

### Example 1: flip ke baad priority wala gaana

1 aur 2 jodo, 1, 2 bana. Flip: 2, 1. `NEXT 9` se 9, 2, 1. `PLAY` 9 deta hai. Bina hilaye store me gaane 1, 2, 9 hain, daayein se padhe jaate hain.

**Kyun ye example?** Flip ke baad `NEXT` wala gaana pehla bane, isliye use asli back par jaana padta hai.

### Brute force

List rakho aur har `FLIP` par ulta karo. 66000 gaane aur 33000 flips par ye lagbhag 2 billion moves hain.

### Optimal

Gaane do-sire wali queue me rakho aur kabhi palto mat. Ek flag batata hai ki asli kram ulta hai. `FLIP` flag badalta hai. `PLAY` flag on ho to daayein sire se leta hai, warna baayein se. `ADD` flag off ho to daayein jaata hai, aur `NEXT` flag on ho to. Har command ka kharcha constant hai.

## Code likho

Input padho, `jukebox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jukebox-queue-that-flips-over-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: queue ulti hone par bhi `NEXT` ko asli front par daalna.

**Reversal ko data par kaam ke bajay padhne ka tareeka maano.**
