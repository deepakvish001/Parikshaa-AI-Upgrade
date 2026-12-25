## Samasya

**Tree ke har node ke liye uske subtree me maujood lagataar sizes ki sabse lambi run nikaalo.**

```text
Input       Output
5           4 3 1 1 1
1 1 2 2
4 6 9 7 5
```

Lohar 4 aur 5 lohar 2 ko size 7 aur 5 dete hain, jo uske apne 6 ke dono taraf hain. Lohar 3 lohar 1 me 9 jodta hai, jiske paas phir 4 se 7 aur 9 hain.

## Samasya samjho

- Team ek subtree hai, aur sirf alag sizes maayne rakhte hain.
- Sizes bade hain, to unhe array me nahi, hash map me rakho.
- Ustad ka number chhota hai, to tree traversal ki zaroorat nahi.

> **Note:** `n` se 1 tak chalne par har shagird apne ustad se pehle poora ho jaata hai.

## Hal tak pahuncho

### Example 1: ek size se do runs ka judna

Set me 2, 3 aur 5, 6, 7 hain. Run 2 se 3 ke dono siron par lambai 2 hai; run 5 se 7 par 3. 4 jodo: left run 2 aur right 3, to nayi lambai 6, jo size 2 aur 7 par likhi jaati hai.

**Kyun ye example?** Isse dikhta hai ki sirf do sire update karne hain, kyunki naya value hamesha kisi sire ko hi chhoo sakta hai.

### Brute force

Har team ke sizes ikatthe karke scan karo. 50000 lohaaron ki line me ye karib `1.25·10^9` values hain.

### Optimal

Har node ko size se run length ka map do. Child ka map parent me jodo, chhota bade me daalte hue, to ek value karib 16 baar se zyada nahi hilti. Naya `x` jodne ke liye `x-1` aur `x+1` ki lambai padho, jod kar 1 badhao, aur `x` tatha dono naye siron par likho. Node ka jawab ab tak ki sabse badi lambai hai; daalne se pehle dono maps ka behtar best lo.

## Code likho

Input padho, `longestRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smiths-team-unbroken-shoe-size-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ek size do baar jodna, ya maps swap karne ke baad child ke map ka best bhool jaana.

**Chhota bade me jodo, aur jo chahiye wo sirf har run ke siron par rakho.**
