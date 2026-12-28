## Samasya

**Child by child likhi hui marks ki line ko aisi table mein rakho jisme har subject ki ek row ho.**

```text
Input               Output
1                   2 3
6 2                 35 42 27
35 90 42 81 27 66   90 81 66
```

Har 2 marks ke baad kaati hui line (35, 90), (42, 81), (27, 66) hai. Pehle marks se row 0 banti hai aur doosre marks se row 1.

## Samasya samjho

- `subjects` batata hai ki ek child ke kitne marks hain.
- `-1` ka matlab hai: ye size baaki sizes se khud nikaalo.
- Jawab ka shape `(subjects, children)` hai, ulta nahi.

> **Note:** Galat kaatne par NumPy koi error nahi deta. Dono tarah se maanga hua shape milta hai, isliye galti sirf numbers dekhne se pakdi jaati hai.

## Hal tak pahuncho

### Example 1: do bachche, teen subjects

Line 7 8 9 4 5 6 hai aur 3 subjects hain. Har child ki ek row se (7, 8, 9) aur (4, 5, 6) milte hain. Ghumane par rows (7, 4), (8, 5), (9, 6) hain. Subject 0 mein 7 aur 4 hain, dono bachchon ka pehla mark.

**Kyun ye example?** Ye itna chhota hai ki har number aankh se dekh sakte ho, aur dono sizes alag hain, isliye ghumana bhoolo to dikh jaata hai.

### Brute force

Line par chalo aur har mark ko uske subject ki list mein jodo. Ye sahi hai, par Python loop ek ek mark ko alag se chhoota hai.

### Optimal

Reshape numbers ko padhne ke kram mein bharta hai, isliye uski rows wahi groups honi chahiye jo line mein saath khade hain: bachche. `(-1, subjects)` mein reshape karo, phir transpose se dono axes ki adla badli karo.

## Code likho

Input padho, `diary_to_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Seedhe `(subjects, -1)` mein reshape karna. Tab row 0 mein line ke pehle kuch marks aate hain, jo alag alag subjects ke hain.

**Reshape kaat-ta hai, transpose ghumata hai; pehle waise kaato jaise line likhi gayi thi.**
