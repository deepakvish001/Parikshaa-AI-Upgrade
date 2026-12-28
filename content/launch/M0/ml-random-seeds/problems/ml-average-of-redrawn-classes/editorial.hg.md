## Samasya

**Class ko usi mein se kai baar dobara nikaalo aur sabse chhota, beech wala aur sabse bada average batao.**

```text
Input      Output
2          66.666667 73.333333 76.666667
3 3 5      10.000000 17.500000 20.000000
40 70 90
2 4 1
10 20
```

Case 1 ki teen redrawn classes ke averages 73.33, 76.67 aur 66.67 hain. Kram mein 73.33 beech mein aata hai.

## Samasya samjho

- Pick bachche ka index hai, aur mark `marks` mein us index par milta hai.
- Ek row ek redrawn class hai, isliye `times` averages bante hain.
- Har pick poori class mein se hota hai. Isiliye bachche do baar aate hain.

> **Note:** Data ko usi mein se dobara nikaalne ke is tareeke ko bootstrap kehte hain. Sabse chhota aur sabse bada average paas paas hon, to class average pakka number hai. Door hon, to kuch hi bachche use tay kar rahe hain.

## Hal tak pahuncho

### Example 1: do bachchon ki class

Marks 30 aur 50 hain. Picks ki rows 0 0, phir 1 0, phir 1 1 hain. Unse marks 30 30, 50 30 aur 50 50 milte hain, averages 30, 40 aur 50. Jawab 30, 40, 50 hai.

**Kyun ye example?** Isme ek bachcha do baar aata hai aur doosra gayab hai, aur isi se average hilta hai.

### Brute force

Classes par loop chalao aur har class ke bachchon par bhi, ek ek mark jodte hue. Ye sahi hai, par ek million picks ka matlab ek million dheeme Python steps.

### Optimal

`marks` ko poori table se index karne par usi shape ki marks ki table milti hai. Columns ke saath saath average lene se har row ka ek number bachta hai. Unka sabse chhota, median aur sabse bada hi jawab hai.

## Code likho

Input padho, `redrawn_averages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(times · n) hai aur extra space O(times · n) hai.

Aam galti: Rows ki disha mein average lena. Usse alag alag classes ke bachche mil jaate hain aur `n` numbers bachte hain. `times` aur `n` barabar hon to shape bhi sahi lagti hai.

**Ek row ek class hai, isliye average row ke andar lo.**
