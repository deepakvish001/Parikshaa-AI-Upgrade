## Samasya

**Sabse lamba block nikaalo jo shuru me, end me aur beech me ek baar aaye, bina koi letter saanjha kiye.**

```text
Input             Output
abzzzabqqqzzzab   2 6
```

String `ab` se shuru aur khatam hoti hai, aur ek aur `ab` position 6 se shuru hota hai, to jawab `2 6` hai. Length 3, 4 aur 5 fail hain kyunki dono sire alag hain.

## Samasya samjho

- Teeno copies alag hain, isliye `3L` string ki length se zyada nahi ho sakta.
- Beech wali copy 1 se ginti me `L+1` se `n-2L+1` tak kisi position se shuru hoti hai.
- Best length ke starts me sabse left wala print hota hai.

> **Note:** Copies ka overlap allowed nahi hai. Aam "border jo andar bhi aaye" wale sawaal se yahi sabse bada farak hai.

## Hal tak pahuncho

### Example 1: lambe end block ke liye beech me jagah nahi

`abaxxaxaba` lo. Dono siron par sabse lamba block jo teen baar fit ho sakta hai `aba` hai, par beech me koi teesra `aba` nahi. Agla block `a` hai, aur position 3 par `a` milta hai. To jawab `1 3` hai.

**Kyun ye example?** Jo pehla block try hota hai wo sirf beech ki wajah se fail hota hai. Wahin haar maan li to jawab galat hoga.

### Brute force

Har length bade se chhoti try karo aur har allowed start par block milaao. 200000 letters aur lambe repeats par ye arbon letter checks ban jaata hai.

### Optimal

Z array har position `j` ke liye batata hai ki `j` se kitne letters `s` ki shuruaat se milte hain. Sire tab milte hain jab `z[n-L]` barabar `L` ho. Beech ki copy tab hai jab `L` se `n-2L` tak (0 se ginti) kisi `j` par `z[j]` kam se kam `L` ho. Ab `L` ko `n/3` se neeche lao. `L` chhota hone par window dono taraf badhti hai, to ek chalta hua maximum kaafi hai. Pehli sahi length par ek baar scan karke sabse left start lo.

## Code likho

Input padho, `bestMotif` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:banner-motif-three-separate-co-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: beech wali copy ko end copy par chadhne dena, ya sabse lambe end block ke fail hote hi ruk jaana.

**Jab window sirf badhti hai, to ek running maximum bhaari data structure ki jagah le leta hai.**
