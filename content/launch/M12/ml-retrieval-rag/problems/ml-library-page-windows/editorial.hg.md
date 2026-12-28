## Samasya

**Tokens ki line ko aisi windows mein kaato jo kuch tokens share karti hain, aur aakhri token aate hi ruk jao.**

```text
Input                  Output
2                      2
7 4 1                  0 11 12 13 14
11 12 13 14 15 16 17   3 14 15 16 17
8 4 1                  3
5 6 7 8 9 10 11 12     0 5 6 7 8
                       3 8 9 10 11
                       6 11 12 -1 -1
```

Windows 0 aur 3 se shuru hoti hain. Doosri aakhri token par khatam hoti hai, isliye teesri sirf token 17 ko dohraati.

## Samasya samjho

- Do shuruaaton ke beech ka step `size - overlap` hai, `overlap` nahi.
- `-1` kabhi asli token id nahi hota, isliye wo khaali jagah dikha sakta hai.
- `size` se chhota page bhi ek window deta hai.

> **Note:** Jo tukda doosre ke andar ho, wo baad mein nuksaan karta hai: search wahi words do baar laati hai aur ek kaam ka tukda apni jagah kho deta hai.

## Hal tak pahuncho

### Example 1: ek chhota notice

10 tokens lo, `size` 4 aur `overlap` 1. Step 3 hai. Pehli window ke baad 6 tokens bachte hain, aur 6 / 3 = 2 aur windows unhe dhak leti hain. Shuruaat 0, 3 aur 6 hain, aur aakhri window jagah 9 par khatam hoti hai.

**Kyun ye example?** Yahan division poora hota hai. Jagah 9 par window theek lagti hai, par usme ek hi token hota jo 6 wali window mein pehle se hai.

### Brute force

Do loops mein har window ko ek ek token karke copy karo. Ye sahi hai, par Python mein har token par dheeme loop ka ek kadam lagta hai.

### Optimal

Pehle windows gino: 1 plus `n - size` ko step se divide karke upar round kiya hua, aur kabhi 1 se kam nahi. Phir starts ke column mein offsets ki row jodo. Isse jagahon ki table banti hai. Jagahon ko page ke andar roko, saare tokens ek saath uthao, aur jahan asli jagah ant ke baad thi wahan `-1` likho.

## Code likho

Input padho, `cut_page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · size) hai aur extra space O(m · size) hai.

Aam galti: 0 se `n` tak step ke saath har shuruaat par loop chalana. Jab overlap bache hue tokens se bada ho, to ant mein faaltu windows kat jaati hain.

**Pehli window ke baad kya bacha, wo gino, page ki lambai nahi.**
