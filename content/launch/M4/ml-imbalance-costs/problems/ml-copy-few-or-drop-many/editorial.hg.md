## Samasya

**Labels ko do baar barabar karo, ek baar badi keys wali rows hata kar aur ek baar diye gaye draws se rows copy karke.**

```text
Input            Output
1                4 1 2 3 4
5                1 4
3 3 7 3 7
40 10 30 20 50
1 6000
```

Sabse rare label ki 2 rows hain, isliye label 3 se row 0 hat-ti hai, jiski key sabse badi hai. Sabse common label ki 3 rows hain, isliye label 7 ko ek copy milti hai, row 4.

## Samasya samjho

- Keys barabar hon to chhota index pehle rakha jaata hai.
- Saare labels apne draws ek hi saanjhi list se lete hain.
- Sirf label ki apni pehli rows copy ho sakti hain.

> **Note:** Hatane se common labels ki jaankari jaati hai, copy karne se rare rows baar baar dikhti hain. Dono kaam split ke baad karo: jo copy test rows mein pahunch jaaye wo score ko jhootha achha dikhati hai.

## Hal tak pahuncho

### Example 1: paanch rows ki table

Labels 1 1 1 2 2 hain aur keys 7 3 5 9 4. Label 1 rows 1 aur 2 rakhta hai, label 2 rows 3 aur 4. Copy ke liye label 2 ko ek row chahiye; draw 4000 deta hai 4000 · 2 / 10000 = 0.8, yaani jagah 0, row 3.

**Kyun ye example?** Isse dikhta hai ki rakhi hui rows keys se aati hain, jabki copies index ke kram se.

### Brute force

Har label ke liye table par chalo aur Python lists banao. 1,001 labels aur 30,000 rows par ye 30 million steps hain.

### Optimal

Rows ko `np.lexsort` se label aur key par sort karo. Jagah minus label ki shuruaat rank hai, aur sabse chhote size se neeche ke rank bachte hain. Copies ke liye sirf label par stable sort karo. `np.repeat` har label ko utni baar likhta hai jitni copies chahiye, isliye saari jagahein whole-number arithmetic ki ek line se aati hain.

## Code likho

Input padho, `level_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + w) hai aur extra space O(n + w) hai.

Aam galti: Copies ke liye bhi key se sorted list use karna. Tab jagah usi label ki doosri row par ishaara karti hai, aur kuch toota hua nahi dikhta.

**Groups saath saath pade hon to ek shuruaat aur ek lambai har loop ki jagah le lete hain.**
