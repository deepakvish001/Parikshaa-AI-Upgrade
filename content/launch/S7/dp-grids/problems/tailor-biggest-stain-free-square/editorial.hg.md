## Samasya

**Bina daag wale sabse bade chaukor tukde ki side nikaalo.**

```text
Input   Output
3 3     2
..x
...
x..
```

Upar-baayein ke chaar chhote squares saaf hain, to side 2 chalti hai. Side 3 poora kapda hoga, jisme daag hain.

## Samasya samjho

- Tukda lakeeron par katta hai, to sides poore numbers hain.
- Square hona chahiye, sirf rectangle nahi.
- Jawab side hai, area nahi.

> **Note:** Har chaukor tukde ko uske neeche-daayein kone se socho.

## Hal tak pahuncho

### Example 1: saaf squares

`..` aur `..` lo. Upar ki row se 1, 1 milta hai. Doosri row ke baayein cell se 1. Aakhri cell ke upar 1, baayein 1 aur diagonal 1 hai, to wo 1 + 1 = 2 deta hai.

**Kyun ye example?** Isse dikhta hai ki side 1 wale teen padosi side 2 banate hain.

### Brute force

Har kona aur har side try karo aur andar ka har chhota square dekho. 500 by 500 kapde par ye arabon checks hain.

### Optimal

Saaf cell par side `k` ka square tabhi khatam hota hai jab upar, baayein aur upar-baayein ke cells kam se kam side `k - 1` ke square khatam karein. To uski side teeno ke `min` + 1 hai. Ek row rakho, aur overwrite hone se pehle purani upar-baayein value yaad rakho.

## Code likho

Input padho, `biggestSquare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-biggest-stain-free-squa-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: sirf upar aur baayein dekhna, jisse door wale kone ka daag chhoot jaata hai.

**Sabse kamzor padosi tay karta hai ki square kitna bada hoga.**
