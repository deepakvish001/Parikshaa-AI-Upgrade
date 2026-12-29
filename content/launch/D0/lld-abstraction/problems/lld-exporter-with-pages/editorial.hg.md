## Samasya

**Paging ek baar likho, aur har format sirf bataye ki uski lines kaisi dikhti hain.**

```text
Input          Output
7              Page 1
text 2 10      1. asha 40
row asha 40    2. ravi 20
row ravi 20    2 rows, 60 rupees
row meera 30   Page 2
row zoya 10    3. meera 30
row kabir 15   4. zoya 10
export         2 rows, 40 rupees
               Page 3
               5. kabir 15
               1 rows, 15 rupees
```

Ek page par do rows aati hain, isliye paanch rows ko teen pages chahiye. Row ke number pages ke paar chalte hain, jabki count aur sum har page par naye shuru hote hain.

## Samasya samjho

- `header`, `row` aur `footer` ka koi sahi default nahi, isliye wo abstract hain.
- `keeps` ka hai, true, isliye bachcha use zaroorat ho tabhi badalta hai.
- Page number, row number aur sum frame ka kaam hai. Bachchon ko wo mil jaate hain.

> **Note:** Jo step bachcha badal sakta hai par badalna zaroori nahi, use hook kehte hain.

## Hal tak pahuncho

### Example 1: hostel ki ek manzil ke dues

Amounts 8, 3 aur 6 hain, ek page par ek row, least 5. 3 chhoot jaata hai. Page 1 par number 1 aur sum 8, page 2 par number 2 aur sum 6. Page 3 hai hi nahi.

**Kyun ye example?** Isse dikhta hai ki rows pehle chuni jaati hain, pages baad mein kaate jaate hain.

### Brute force

Page ka loop har bachche mein likho. Tab har format ke paas aakhri page aur number ka apna version hai, aur galti ek mein sudharti hai aur doosre mein reh jaati hai.

### Optimal

`exportRows` pehle har row ke liye `keeps` se poochta hai. Phir rakhi hui rows ko `perPage` ke tukdon mein kaatta hai; khaali list se bhi ek tukda banta hai. Har tukde ke liye wo header, row aur footer ko zaroori numbers ke saath call karta hai. Saari ginti local hai, isliye exporter do exports ke beech kuch yaad nahi rakhta.

```text
                 «abstract»
                  Exporter
     exportRows(rows)   = pages, numbers, sums
     header*  row*  footer*     (* abstract)
     keeps = true               (may be changed)
         ^             ^              ^
         |             |              |
   CsvExporter   TextExporter    TagExporter
                 keeps: least    (the program's)
```

## Code likho

Ek `Exporter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for an export hai aur extra space O(n) hai.

Aam galti: Exporter ke field mein ginna. Pehla export sahi hai aur doosra galat number se shuru hota hai. Doosri galti wo frame hai jo `keeps` se poochhne ke bajay ek bachche ka niyam khud jaanta hai.

**Kram aur ginti parent mein rakho, aur sirf roop bachchon mein.**
