## Samasya

**Do threads, jinme har ek sirf apni sorted list dekhta hai, saari values ek hi sorted order mein kaise bolein?**

```text
Input     Output
3 2 5 9   A2 B4 A5 B6 B8 A9
3 4 6 8   A2 B4 A5 B6 B8 A9
```

Pehla sorter 2 bolta hai, phir 4 doosre ka hai, phir 5 pehle ka, aur aise hi, chahe jo bhi pehle shuru ho.

## Samasya samjho

- Koi thread sirf apni list se faisla nahi kar sakta.
- Doosra shayad shuru hi na hua ho, isliye jawab na aana matlab wait.
- Khatam hua dher batana zaroori hai, warna doosra hamesha rukta rahega.

> **Note:** barabari mein hamesha pehla sorter jeetta hai.

## Hal tak pahuncho

### Example 1: ek dher pehle khatam

Pehle ke paas 3 aur 9, doosre ke paas 4. Pehla 3 dikha kar rukta hai; doosra 4 dikhata hai aur dekhta hai 3 chhota hai, to rukta hai. Pehla 3 bolta hai, phir 9 dikhata hai. Ab doosra 4 bolta hai aur khatam hokar pehle ko batata hai. Pehla 9 bolta hai.

**Kyun ye example?** doosra jaldi khatam hua aur pehla phir bhi aage badha.

### Brute force

Dono lists wala ek thread seedha merge hai, par har sorter apne dher ka maalik hai aur output usi ke thread se aana chahiye. Har call se pehle thodi der sona sirf andaaza hai.

### Optimal

Dono methods ek hi object par synchronized hain. Sorter apna top value likhta hai, use shown mark karta hai aur `notifyAll` call karta hai. Wo tab tak rukta hai jab tak doosra khatam na ho, ya aisi value na dikhaye jo use aage jaane de: pehle sorter ke liye barabar ya badi, doosre ke liye sirf badi. Bolne ke baad wo apna mark hataata hai. Dher khatam hone par done set karke doosre ko jagata hai.

## Code likho

Ek `Merger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(1) hai.

Aam galti: done mark karna bhool jaana, ya doosre ke koi value dikhane se pehle hi compare karna.

**Thread sirf pakki baat par chale, aur saathi ka khatam hona aisi baat hai jo use batani padti hai.**
