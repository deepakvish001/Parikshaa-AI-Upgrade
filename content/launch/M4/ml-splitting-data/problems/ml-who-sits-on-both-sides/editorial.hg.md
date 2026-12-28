## Samasya

**Wo test records dhoondho jinka student train pile mein bhi hai, aur unke bina program ko dobara score karo.**

```text
Input         Output
1             3 0.833333 0.666667
4 6           2 7 9
4 7 7 9
7 2 9 5 7 2
1 3 0 2 1 3
1 0 0 2 1 3
```

6 mein se 5 achha lagta hai, par 3 sahi guesses students 7 aur 9 ke hain, jinse program mil chuka tha. Baaki par 3 mein se 2 hai.

## Samasya samjho

- Pehla number records ginta hai; aakhri line students dikhati hai, har ek ek baar.
- Jo student sirf train pile mein hai wo list mein nahi aata.
- New record na ho to naapne ko kuch nahi hai, isliye jawab `-1` hai, 0 nahi.

> **Note:** Jab dono accuracy mein bada farq ho, to galti split ki hai. Agli baar poore students baanto.

## Hal tak pahuncho

### Example 1: ek chhota run

Train mein students 1, 2, 3 hain. Test mein 3, 3, 8, 9, aur guesses sahi, sahi, galat, sahi hain. Sab: 4 mein se 3, 0.75. Familiar: student 3 ke do records. New: 2 mein se 1, 0.5. List mein sirf student 3 hai.

**Kyun ye example?** Yahan ek familiar student ke do records hain, isliye students ginna aur records ginna alag number dete hain.

### Brute force

Har test record ke liye train pile par chalo. Dono taraf 30,000 records ho to ye 900 million comparisons ho sakte hain.

### Optimal

Poore arrays par ek membership test har test record ke liye true ya false deta hai. Uska sum pehla jawab hai, uska ulta new records chunta hai, aur familiar student numbers bina repeat ke, sort kiye hue, list hain. True aur false ka average hi accuracy hai.

## Code likho

Input padho, `read_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((a + b) log (a + b)) hai aur extra space O(a + b) hai.

Aam galti: Jab saare records familiar ho tab khaali group ka average lena. NumPy sirf warning dekar `nan` deta hai.

**Score sirf un logon par maayne rakhta hai jinse model kabhi nahi mila.**
