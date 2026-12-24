## Samasya

**Har jode ke liye wo pehla minute batao jab dono messages ek hi member ke paas hon.**

```text
Input         Output
6 3           3
2 3 4 4 4 1   4
1 2           0
6 1
5 5
```

Pehle sawaal me messages 1,2 phir 2,3 phir 3,4 phir 4,4 par jaate hain, to minute 3 par milte hain. Teesra sawaal ek hi member se shuru hai, jawab 0.

## Samasya samjho

- Dono messages ek saath chalte hain, har minute ek step.
- Alag minutes par ek hi member se guzarna nahi ginta.
- Member khud ko bhi forward kar sakta hai.

> **Note:** Ek baar saath aaye to saath hi rehte hain, kyunki niyam ek hi hai.

## Hal tak pahuncho

### Example 1: ek member me jaati do tails

Agle members 3, 4, 5, 5, 5 lo aur 1 aur 2 se shuru karo. 1 minute baad messages 3 aur 4 par hain, abhi alag. 2 minute baad dono 5 par. Jawab 2 hai.

**Kyun ye example?** Dono tails ki lambai barabar hai, to wo saath pahunchte hain. Alag lambai ho aur end me self loop ho, to bhi lambi wali ke pahunchte hi mil jaate hain.

### Brute force

Minute minute simulate karo. Na milne wale jode ko n minutes tak chalana padta hai, aur 40000 sawaalon par ye 1.6 billion steps hain.

### Optimal

Agar minute t par messages saath hain to har baad ke minute par bhi saath hain. To jawab wo jagah hai jahan alag se saath me badalta hai. `up[k][i]` banao, yani 2 ki power k minutes baad wala member. Sabse bade k se neeche, dono ko tabhi jump karao jab wo tab bhi alag rahein, aur t me jump jodo. Aakhir me wo, 17 tables ke andar, alag hone ke aakhri pal par hain. Ek aur step unhe jod de to jawab t + 1, warna wo kabhi nahi milte.

## Code likho

Input padho, `meetMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-rumours-first-same-holder-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: dono ke visit kiye members ke sets milana. Common member ka koi matlab nahi agar minute alag ho.

**Jo gun ek baar true hokar true hi rahe, use doubling jumps se dhoondo.**
