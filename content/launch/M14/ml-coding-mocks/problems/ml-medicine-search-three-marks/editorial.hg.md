## Samasya

**Search ki lists ko teen tareekon se parkho aur un searches ka mean lo jinka jawab ho sakta tha.**

```text
Input     Output
1         0.500000 0.500000 0.578764 1
2 4 3 2
0 3 1 0
0 0 0 0
0 1 2
3 2 1
```

Kaam ki dawaiyon ke grades 3 aur 1 hain. Pehli do jagah mein grade 0 aur grade 3 hain, isliye recall 1/2, first hit 1/2 aur order mark 4.416508 / 7.630930 = 0.578764 hai.

## Samasya samjho

- Kaam ki matlab grade 0 se upar; grade kitna bada hai, ye sirf order mark mein matter karta hai.
- `k` recall aur order mark ko kaatta hai, par first hit ko nahi.
- Ginti batati hai ki mean kitni searches par liya gaya.

> **Note:** Marks alag alag baat keh sakte hain. List sab kuch dhoondh kar bhi sabse achhi dawai ko aakhir mein rakh sakti hai.

## Hal tak pahuncho

### Example 1: ek chhoti list

Saare grades 2, 1, 0, 0 hain aur list 1, 0, 2 dikhati hai, `k` 3 hai. Recall 2/2 hai. First hit 1 hai. Sum 1 + 0 + 3/2 = 2.5 hai, sabse achha 3 + 1/1.585 = 3.631. Order mark 0.689 hai.

**Kyun ye example?** Yahan recall aur first hit dono poore hain, aur sirf order mark dekhta hai ki grade 2 der se aaya.

### Brute force

Plain Python mein har search aur har jagah par chalo. Steps ki ginti theek hai, par har step dheema hai.

### Optimal

Jin searches mein kuch kaam ka nahi unhe hatao. Har dikhayi gayi dawai ka grade dekh kar jagah wali table banao. Ginti aur 0 se upar wali pehli jagah se do marks milte hain. Teesre ke liye grades ki poori rows sort karo aur dono sums mein weights ki ek hi row lo.

## Code likho

Input padho, `search_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q m log m) hai aur extra space O(q m) hai.

Aam galti: Sabse achhi list dikhayi gayi dawaiyon se banana. Tab jo search sabse achhi dawai chhupa de, use bhi poore marks milte hain.

**Ek baar numbers ko jagah ke grades mein badlo, phir teeno marks usi table se padhe jaate hain.**
