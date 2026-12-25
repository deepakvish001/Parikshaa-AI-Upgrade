## Samasya

**Line ko `k` bays me aise kaato ki total belt lambai sabse kam ho.**

```text
Input         Output
6 2           1
1 2 1 2 3 3
```

Bays 1-2 aur 3-6 ko sirf type 3 ki do boriyon ke beech lambai 1 ki belt chahiye.

## Samasya samjho

- Ek belt ek bay aur ek fasal type ki hoti hai.
- Uski lambai bay ke andar aakhri position minus pehli position hai.
- Theek `k` bays chahiye, aur koi khaali nahi.

> **Note:** Jo type bay me ek hi baar ho, uski wahan koi cost nahi.

## Hal tak pahuncho

### Example 1: do type jo ek doosre ko kaatte hain

Boriyan 4, 6, 4, 6 aur do bays lo. Beech se kaatne par kisi bay me repeat nahi, to total 0. Ek bay hoti to har type ko lambai 2 chahiye thi, yaani 4.

**Kyun ye example?** Isse dikhta hai ki ek sahi cut kai belts hata sakta hai.

### Brute force

Har layer aur har end ke liye aakhri bay ko left me badhao aur har cut try karo. Sabse bade size par ye karib 250 million steps hain.

### Optimal

Pehli se aakhri bori tak ki belt us type ki padosi boriyon ke gaps ka jod hi hai. To har gap tabhi ginta hai jab uski dono boriyan bay me hon. End par ek bori jodne ya hatane se ek gap badalta hai, jo previous ya next array se milta hai. Saath hi, chhoti bay ke andar ka gap uske aas paas ki har badi bay ke andar bhi hai, isliye end badhne par best aakhri cut peeche nahi jaata. Har layer ka beech wala end solve karo, phir cuts ki range dono halves me baanto. Bay ke pointers har level par thoda hi chalte hain.

## Code likho

Input padho, `beltLength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:conveyor-belts-across-godown-b-run]]

Time complexity O(k · n log n) hai aur extra space O(n) hai.

Aam galti: Divide and conquer ke andar bay ko har baar shuru se ginna, jisse square cost laut aati hai.

**Cost ko pairs ka jod likho, to use khiskaana aur cut par bharosa karna dono aasaan ho jaate hain.**
