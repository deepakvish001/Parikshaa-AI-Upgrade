## Samasya

**`n` me se `k` posts chunne ke har tareeke me sabse lambe khaali hisse ko jodo.**

```text
Input   Output
5 3     14
```

5 posts aur 3 boats me 2 posts khaali hain. 10 me se 4 chunavon me wo saath hain aur 6 me alag, to total 14.

## Samasya samjho

- Boats ek jaisi hain, sirf posts ka set matter karta hai.
- Quay ke dono sire bhi hisse hain.
- Chunav bahut zyada hain, to prime modulo me kaam karo.

> **Note:** Ek boat aur 4 posts me gaps 3, 2, 2, 3 hain.

## Hal tak pahuncho

### Example 1: paanch posts par do boats

5 posts par 2 boats rakho: 3 khaali posts 3 hisson me bante hain. Teeno ek hisse me 3 tareeke, 2 aur 1 me 6 tareeke, aur 1, 1, 1 ek baar. Total `9 + 12 + 1 = 22`.

**Kyun ye example?** Isse dikhta hai ki gap khaali posts ke `k + 1` hisson me sabse bada hissa hai.

### Brute force

Saare `C(n, k)` chunav banao aur har ek naapo. Kuch darjan posts ke baad na-mumkin.

### Optimal

Kisi gap ki value utni hai jitne `L ≥ 0` usse chhote hain. To jawab `L` par un chunavon ka sum hai jinka gap `L` se bada hai. Ye saare chunav minus wo jinme har hissa zyada se zyada `L` hai. Khaali posts `s = n − k`, `k + 1` hisson me bante hain. `j` chune hisson ko kam se kam `L + 1` posts do, unhe hata do, aur baaki azaad baanto: `C(s − j(L+1) + k, k)`. Signs badalte jao. `j` ka loop `s / (L+1)` par rukta hai, to total harmonic sum hai.

## Code likho

Input padho, `gapTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quay-longest-empty-stretch-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf boats ke beech wale `k − 1` hisse ginna.

**Maximum ke liye gino ki wo limit ke neeche kitni baar rehta hai.**
