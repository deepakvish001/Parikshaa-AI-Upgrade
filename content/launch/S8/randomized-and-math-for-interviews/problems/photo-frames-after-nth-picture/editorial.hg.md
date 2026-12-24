## Samasya

**Batao ki di gayi photo aane ke theek baad frame me kaunsi photo thi.**

```text
Input        Output
7 2 4        3
0 5 7 12 4   4
5 1          0
7 2          6
1 2
7 1
```

Frame 1 me photos 1, 3 aur 6 aati hain, frame 2 me 2 aur 4. Photo 5 ke baad frame 1 ki aakhri photo 3 hai.

## Samasya samjho

- Pehli `k` photos bina draw ke frames bharti hain.
- Baad wali photo `i` i me se k chance se dikhti hai, aur ek frame leti hai.
- Sawaal peeche dekhta hai: sirf `t` tak ki photos gini jaati hain.

> **Note:** Pehli photo ke baad frame dobara kabhi khaali nahi hota.

## Hal tak pahuncho

### Example 1: ek frame

1 frame, 4 photos, aur photos 2, 3, 4 ke draws 0, 1, 4 lo. Places 1, 2 aur 1 hain. To frame 1 ki list 1, 2, 4 hai. Photo 3 ke baad wo 2 dikhata hai, aur photo 4 ke baad 4.

**Kyun ye example?** Photo 3 reject hoti hai, to moment 3 ka jawab ek purani photo hai.

### Brute force

Har sawaal ke liye stream dobara chalao. 50000 photos aur 50000 sawaal par ye arbon steps hain.

### Optimal

Stream sirf ek baar chalao. Jab bhi photo `i` frame `p` me aaye, `p` ki list me `i` jodo. Lists apne aap badhti hui hain, aur sab milakar zyada se zyada `n` photos rakhti hain. Sawaal par `f` ki list me binary search se `t` tak ki aakhri photo dhoondo, na mile to 0.

## Code likho

Input padho, `framePhotos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:photo-frames-after-nth-picture-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: `t` se strictly chhoti photos dhoondna, jisse usi moment aayi photo chhoot jaati hai.

**Beete waqt ke sawaal ke liye har badlaav uske time ke saath rakho.**
