## Samasya

**Nikalo ki pichhle saal ki book is saal har message par kitne bits leti hai, aur nayi book unmein se kitne bachaati.**

```text
Input   Output
2       1.750000000 0.250000000
3       1.207518750 0.207518750
2 1 1
2 4 2
3
1 1 0
3 1 0
```

Pehla message aadha traffic hai par uska code 2 bits ka hai, jabki 1 bit kaafi tha; yahan 0.5 bits gaye, aur doosra message 0.25 wapas laata hai.

## Samasya samjho

- Is saal ke shares batate hain kitni baar dena hai; pichhle saal ke shares batate hain kitna.
- Har saal ko uske apne sum se bhaag do, uske saare messages ke saath.
- Code na hona sirf us message ke liye maayne rakhta hai jo is saal bheja gaya.

> **Note:** `old` ko cross-entropy kehte hain. Zyadatar classifiers isi loss par train hote hain: $p$ sach hai aur $q$ wo jo model maanta hai.

## Hal tak pahuncho

### Example 1: do messages jinhone jagah badli

Is saal 1 aur 3, pichhle saal 3 aur 1. Ab shares 1/4 aur 3/4 hain, aur purane code 0.415 aur 2 bits ke. Kharch 0.25 x 0.415 + 0.75 x 2 = 1.604 hai. Sabse achha 0.811 hai, isliye 0.793 bits barbaad hain.

**Kyun ye example?** Aam message ko lamba code mila, aur book isse bura kuch nahi kar sakti.

### Brute force

Messages par ek loop, har ek ke do logarithm, pehle se linear hai, 30,000 steps. Array wala roop wahi kaam kam lines mein karta hai.

### Optimal

Is saal bheje gaye messages ka mask banao. Unmein se kisi ka pichhle saal 0 ho to jawab infinite hai aur kaam khatam. Warna mask par $p$ aur $q$ lo, code lambaiyon ke dono arrays banao, aur dono ko $p$ se weight do. Farq hi barbaadi hai, aur wo 0 se neeche kabhi nahi jaati.

## Code likho

Input padho, `old_book_cost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: Logarithm ke andar chhota sa number jod dena. Isse code ka na hona chhup jaata hai, aur jawab us chhote number par tikta hai jo tumne yun hi chuna.

**Sach weight tay karta hai, book lambai tay karti hai.**
