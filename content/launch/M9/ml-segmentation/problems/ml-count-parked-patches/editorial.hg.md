## Samasya

**Us program ko theek karo jo mask ke jude hue patches ko number deta hai, chhote hatata hai aur baaki ko size se lagata hai.**

```text
Input     Output
2         2 2 2
3 5 8 2   0 0 1 0 2
00101     0 1 0 0 2
01001     0 0 0 0 0
00000     3 2 1 1
2 4 4 1   0 2 0 0
0100      3 0 1 1
1011
```

Kone gine jaate hain, isliye row 0, column 2 aur row 1, column 1 ke pixels 2 ka ek patch hain. Wo daayein ki jodi jitna bada hai, aur pehle shuru hota hai.

## Samasya samjho

- 8 padosiyon mein se chaar padhne ke kram mein pehle aate hain: baayan, upar baayan, upar, upar daayan.
- Theek `least` pixels wala patch rehta hai.
- Aakhri numbers ka pehle pass ke numbers se koi lena dena nahi.

> **Note:** Patch ka sabse chhota number uske padhne ke kram ke pehle pixel ka hota hai, isliye barabar sizes ka kram bhi usi se tay hota hai.

## Hal tak pahuncho

### Example 1: teen lines jo milti hain

Numbers 1, 2 aur 3 upar ki row mein shuru hote hain. Neeche 1, 2 se milta hai: 2 ka note 1 kehta hai. Baad mein 2 ki doosri baanh 3 se milti hai. Kharaab program chhota yaani 2 leta hai, aur 2 aur 3 dono ke note mein 2 likh deta hai. 2 se 1 ka link mit gaya. Roots ke saath 2 se 1 milta hai, isliye 3 ka note 1 ban jaata hai.

**Kyun ye example?** Iske liye teen numbers chahiye. Do mein galti kabhi nahi dikhti, isliye saadi pictures sahi lagti thi.

### Brute force

Har pixel ko aas paas ka sabse chhota number lene do jab tak kuch na badle. 74,000 pixels ke saanp mein number poore shareer par rengta hai, isliye bahut saare passes lagte hain.

### Optimal

Mask ko ek baar padho. Pixel apne pehle padhe padosiyon se unke root poochta hai. Koi na ho to naya number kholta hai; warna sabse chhota root leta hai, aur baaki roots uske neeche lag jaate hain. Phir har number ki jagah uska root rakho, sizes gino, chhote hatao, aur ghatte size aur badhte root se sort karo.

## Code likho

Input padho, `number_patches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H * W) hai, bas ek bahut chhote factor ka farq, aur extra space O(H * W) hai.

Aam galti: Do mein se sirf ek galti theek karna. Upar daayein ka chhoota padosi sirf `near = 8` par dikhta hai, khoya hua note dono par.

**Roots ko jodo, kabhi un numbers ko nahi jo haath mein hain.**
