## Samasya

**Wo cut aur gayab readings ki wo side dhoondho jisse Gini impurity sabse zyada gire.**

```text
Input                    Output
2                        35.000000 R 0.489796
7 1                      15.000000 R 0.320000
10 20 nan 30 40 nan 50
0 0 1 0 1 1 1
5 1
30 10 20 40 50
1 0 1 1 1
```

Dono gayab reading wale scooters ko engine chahiye, jaise 35 km se upar walon ko, isliye unhe right bhejne se dono dher saaf ho jaate hain aur fall poori impurity hai, 0.489796.

## Samasya samjho

- Saari gayab readings ek hi taraf jaati hain.
- Wo impurity mein bhi ginte hain aur side ke sabse chhote size mein bhi.
- Koi gayab na ho to badi side batayi jaati hai, baad ke liye.

> **Note:** Gayab value aksar khud kuch batati hai. Yahan purane scooter ka odometer zyada baar toota hota hai. Average reading bhar dene se yahi baat chhup jaati.

## Hal tak pahuncho

### Example 1: do ka dher

Readings 10 (theek), 20 (kharab), do gayab, dono kharab. Poori impurity 2 · 0.75 · 0.25 = 0.375 hai. Cut 15, dher left: ek theek aur do kharab, saamne ek kharab, fall 0.375 − 0.75 · 0.444 = 0.042. Dher right: dono taraf saaf, fall 0.375. Jawab 15, R.

**Kyun ye example?** Cut dono baar wahi hai; sirf side se fall nau guna badal jaata hai.

### Brute force

Har cut aur har side ke liye saare scooters ko phir se do dher mein baanto. 50,000 readings par ye 5 billion steps hain.

### Optimal

Known readings ko sort karo aur running ginti lo. Gayab wala dher sirf do number hai. Unhe left ki ginti mein jodo ya na jodo: isse falls ke do columns ek saath ban jaate hain. Table ko cut dar cut padho, left pehle right baad mein, aur sabse bade ke `1e-9` ke andar wali pehli value lo.

## Code likho

Input padho, `cut_with_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sort karte samay `nan` ko array mein chhod dena. NumPy use ant mein rakhta hai, isliye gayab wale bina kisi ke chune hamesha right jaate hain.

**Gayab dher bas ek aur cheez hai jo left ya right ja sakti hai: dono try karo.**
