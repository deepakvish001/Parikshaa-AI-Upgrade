## Samasya

**Us tool ko theek karo jo aise photos ki list banata hai jinka diya hua label kisi doosri class se haar jaata hai.**

```text
Input           Output
1               2
5 3             3 0 350
0 900 50 50     1 1 50
0 400 450 150
1 100 500 400
1 650 300 50
2 200 100 700
```

Class 1 sharmeeli class hai: uske do photos ke paas 500 aur 300 hain, isliye uski line sirf 400 hai, aur 450 wala photo 1 use paar karta hai.

## Samasya samjho

- Class ki line un photos se banti hai jinhe logon ne ye label diya.
- Rival ko apni line paar karni hai aur diye hue label ke chance se bhi zyada hona hai.
- Jis class ka koi photo nahi uski line nahi hai, isliye wo kabhi rival nahi ban sakti.

> **Note:** Chances aise model se aane chahiye jisne us photo par training na ki ho; warna usne galat label rat liya hoga.

## Hal tak pahuncho

### Example 1: do signs ka chhota set

Label 0 ke chances 800 aur 400 hain, isliye uski line 600 hai. Label 1 ka ek photo hai, 500 ke saath. Doosre photo ke paas class 1 ka 600 hai: wo 500 paar karta hai aur 400 se zyada hai, isliye suspect hai, gap 200.

**Kyun ye example?** Galat label ne apni hi class ki line neeche kheechi, phir bhi photo pakda gaya.

### Brute force

Har photo aur class ke liye line phir se nikalo. 20,000 photos par ye billions steps hain.

### Optimal

Program mein do galtiyan thi. Wo photos ko model ki pasand wali class se group karta tha. Aise photos ke chances chune hue hi bade hote hain, isliye har line bahut upar thi. Diye hue label se group karo. Phir 0 ginti wali class ko bachi hui division se line 0 milti thi, aur 0 ko har chance paar karta hai. Use infinity do. Poori table ke saath comparisons waise hi rehte hain.

## Code likho

Input padho, `find_suspects` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n K + n log n) hai aur extra space O(n K) hai.

Aam galti: Sab classes ke liye ek hi line rakhna. Jin classes mein model hamesha sure hai wo aasani se paar ho jaati hain, sharmeeli kabhi nahi.

**Har class ko uske apne aam bharose se naapo.**
