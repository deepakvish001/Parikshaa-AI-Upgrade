## Samasya

**Roll numbers ki range ko ab tak bheje gaye amnesty letters gino.**

```text
Input            Output
5 7              4
50 20 80 50 10   3
1 1 5 60         3
1 1 4 40
3 1 5
2 5 90
1 4 5 30
3 4 5
3 1 3
```

Cap 60 par sirf 80 wala fine ghatta hai. Cap 40 par students 1, 3 aur 4 ke 50, 60 aur 50 ghatte hain. Kul chaar letters. Baad me cap 30 student 4 aur student 5 ke naye total tak pahunchta hai.

## Samasya samjho

- Letter tabhi jaata hai jab fine sach me ghate.
- Naya total na letter bhejta hai, na purana hataata hai.
- Sawaal range ke saare students ke letters jodta hai.

> **Note:** Jis student ka fine c ke barabar hai, amnesty uske liye kuch nahi karti.

## Hal tak pahuncho

### Example 1: chaar students ka ek block

Block me fines 9, 4, 9, 2 hain. 6 par amnesty sirf do nau ko badalti hai, kyunki agla bada fine 4 hai. To block ko 2 letters milte hain aur wo 6, 4, 6, 2 ban jaata hai, kisi ke paas jaaye bina. Baad me neeche jaane par sirf un halves ko ek ek waiting letter milta hai jinka sabse bada fine 9 tha.

**Kyun ye example?** Letters sirf sabse bade fines ke hain, aur yahan dono halves me ek ek hai.

### Brute force

Har event me range par chalo. 30000 students par 30000 events yaani karib 900 million steps.

### Optimal

Har node me sabse bada fine, us par kitne students, strictly doosra sabse bada, aur neeche bheje letters rakho. c sabse bade se kam na ho to kuch nahi hota. c doosre sabse bade se strictly upar ho to sirf sabse bade fines badalte hain: unki ginti letters me jodo, sabse bade ko c karo, aur ek waiting letter yaad rakho. Warna neeche jao. Push down me pehle dono child maxima me se bada lo. Sirf us value wale children ke paas block ke sabse bade fines the, to naya value aur waiting letters sirf unhe milte hain. Naya total raaste par push down karta hai, leaf likhta hai aur dobara banata hai; wahan stored letters bache rehte hain. Cap sirf alag values ko milata hai, isliye gehre walks kam hi rehte hain.

## Code likho

Input padho, `letterCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:amnesty-letters-per-student-co-run]]

Time complexity O((n + q) log² n) hai aur extra space O(n) hai.

Aam galti: waiting letters dono children ko de dena.

**Maximum ki lazy ginti sirf maximum ke peeche jaani chahiye.**
