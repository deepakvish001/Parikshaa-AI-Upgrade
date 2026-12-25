## Samasya

**C mein aisa stack kaise banayein jo koi bhi item type rakhe aur badhte hue tez aur safe rahe?**

```text
Input              Output
7                  1
p 40               1
b basmatirice 25   2
p 15               15 basmatirice 25
t                  15
P                  2
E                  basmatirice 25
B                  40
                   basmatirice 25
```

Sample 1 mein `E` wahi box push karta hai jo pehle se top par hai, isliye `B` se pehle dher mein do barabar boxes hain.

## Samasya samjho

- Stack ko sirf item ka size pata hai.
- `D` aur `E` ek aisa address dete hain jo stack ke andar hai.
- Dher 56 bytes ke 60000 items tak badh sakta hai.

> **Note:** push bytes copy karta hai, isliye baad mein source badle to farak nahi.

## Hal tak pahuncho

### Example 1: bhara stack khud ko copy karta hai

Jagah 4 ki ho aur 4 items bhare hon, aur top copy karna ho. 8 items ka naya block liya. 4 purane items usme gaye. Ab item apne purane address se padha, jo abhi zinda hai, aur paanchvan bana kar likha. Uske baad hi purana block free hua. Pehle `realloc` karte to padhte waqt purana address ja chuka ho sakta tha.

**Kyun ye example?** teen kadmon ka order hi self copy ko safe banata hai.

### Brute force

Har push par theek ek item zyada ka block lo aur sab copy karo. 60000 boxes par lagbhag sau arab bytes copy hote hain.

### Optimal

Shuru mein `size` rakho aur item `i` ke liye `data + i * size` use karo. `len`, `cap` tak pahunche to dugni capacity ka block lo, purane items copy karo, naya item copy karo, phir purana block free karo. Capacity double hoti hai, isliye saare pushes ki kul copy final size ka chhota multiple hai. Pop `len` ghata kar bahar copy karta hai; peek address ya `NULL` deta hai.

## Code likho

Input padho, `stackPush` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * size) hai aur extra space O(q * size) hai.

Aam galti: `realloc` call karke phir `item` se padhna, jo usi block ke andar point karta tha jo abhi khisak gaya.

**Guna karke badhao, aur jise padh rahe ho use free mat karo.**
