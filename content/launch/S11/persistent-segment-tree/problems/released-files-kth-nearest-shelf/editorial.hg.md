## Samasya

**Har visitor ke liye shelf p ke aas paas sabse chhoti window dhoondo jisme Y tak ke saal wali k files hon.**

```text
Input                                Output
7 5                                  1
1990 2005 1970 2010 1985 2000 1975   3
4 1990 2                             0
4 1990 3                             3
2 2005 1                             -1
6 1975 2
1 1970 2
```

Pehla visitor shelves 1, 3, 5 aur 7 padh sakta hai. Pahunch 1 me hi shelves 3 aur 5 aa jaati hain.

## Samasya samjho

- File tab padhi ja sakti hai jab uska saal pass se upar na ho.
- Window p ke beech me hoti hai aur corridor ke siron par bas kat jaati hai.
- `-1` sirf Y aur k par tika hai, p par nahi.

> **Note:** Yahan versions saalon ke kram me bante hain, shelf numbers ke nahi.

## Hal tak pahuncho

### Example 1: tedhi window

Saal 3, 8, 8, 8, 3 lo aur visitor shelf 2 par, pass 3, k = 2. Padhne layak shelves 1 aur 5 hain. Pahunch 1 me sirf shelf 1 aati hai. Pahunch 2 shelf 4 par rukti hai, aur pahunch 3 me shelves 1 se 5 aati hain, to jawab 3 hai.

**Kyun ye example?** Ek file paas hai aur doosri lambi side par door.

### Brute force

Har visitor ke liye saari padhne layak files ki dooriyan sort karo. Sabse bure case me sort se pehle hi karib 600 million dooriyan banti hain.

### Optimal

Shelves ko saal se sort karo aur ek-ek karke segment tree me daalo, har version rakho. Y tak ke saare saalon ke baad wala version theek padhne layak shelves mark karta hai, use sorted saalon par binary search se dhoondo. Agar usme k se kam shelves marked hain to -1. Warna `p-D..p+D` me marked shelves ki ginti D ke saath sirf badhti hai, to D par binary search karo. Har ginti ek version par do baar neeche utarna hai.

## Code likho

Input padho, `walkDistance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:released-files-kth-nearest-she-run]]

Time complexity O((n + q log n) log n) hai aur extra space O(n log n) hai.

Aam galti: search sirf corridor ke paas wale sire tak karna.

**Jab shart values par ek seema ho, to versions values ke kram me banao.**
