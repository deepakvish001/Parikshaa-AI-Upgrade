## Samasya

**Bachchon ko random order mein rakho, aise ki har naam ke saath uske apne marks ki row rahe.**

```text
Input         Output
1             Kabir 40 38
4 2 4         Asha 90 81
Asha 90 81    Ravi 72 60
Ravi 72 60    Meena 55 70
Meena 55 70
Kabir 40 38
```

Order 3 0 1 2 hai. Jagah 0 par purani row 3 aati hai, yaani Kabir, 40 aur 38 ke saath. Jagah 1, 2 aur 3 par purani rows 0, 1 aur 2 aati hain, isliye baaki teen bas ek jagah neeche khisakte hain.

## Samasya samjho

- `order[i]` ek **purani** row ka number hai. Wo batata hai ki jagah `i` par kaun aayega.
- `names` mein ek axis hai aur `marks` mein do, par row number dono mein ek hi bachche ko batata hai.
- Do bachchon ka naam same ho sakta hai, isliye naam se row nahi dhoondh sakte.

> **Note:** Model ke seekhne se pehle rows lagbhag hamesha shuffle hoti hain. Agar answers rows ke saath na chalen to model bakwaas seekhta hai, aur program phir bhi bina error ke chalta hai.

## Hal tak pahuncho

### Example 1: teen kursiyan

Names Asha, Ravi, Meena, marks 9, 5, 7 aur order 2 0 1. Jagah 0 par purani row 2: Meena 7. Jagah 1 par purani row 0: Asha 9. Jagah 2 par purani row 1: Ravi 5. Naye names Meena, Asha, Ravi hain aur naye marks 7, 9, 5.

**Kyun ye example?** Har bachche ko aankh se check kar sakte hain: jodiyan wahi hain, sirf jagah nayi hai.

### Brute force

Bachche ka naam aur marks ek hi list mein rakho, phir ye lists diye order mein copy karo. Kuch alag nahi ho sakta, par ye saari rows par Python loop hai.

### Optimal

Permutation ek baar banao aur `order` mein rakho. Phir dono arrays ko usi se index karo. Row numbers ka array table se poori rows aur list se ek ek naam chunta hai, dono same order mein. Indexing naye arrays banati hai, isliye inputs jaise the waise hi rehte hain.

## Code likho

Input padho, `shuffle_together` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: Marks ke liye generator se naya permutation maang lena. Generator aage badh kar doosra order deta hai, isliye Asha ko Kabir ke marks mil sakte hain.

**Jo cheezein saath ki hain, un sabke liye ek hi order.**
