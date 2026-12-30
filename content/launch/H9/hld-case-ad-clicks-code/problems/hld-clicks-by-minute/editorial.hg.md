## Samasya

**Har click ko us minute me gino jisme wo kiya gaya, aur billing office ko bina faaltu lines ke taaza rakho.**

```text
Input                       Output
13                          counted
30 500                      counted
click 10 c1 p1 ladoo 5      skipped
click 50 c2 p2 ladoo 48     sent nothing
click 61 c1 p1 ladoo 5      counted
close 89                    sent 0/bangles=1 0/ladoo=2
click 90 c3 p1 bangles 59   2
close 90                    counted
live ladoo 0                3
click 100 c4 p2 ladoo 55    2
live ladoo 0                sent 0/ladoo=3
bill ladoo 0 1              3
close 120
bill ladoo 0 1
```

Minute 0, 90 par `ladoo` ke 2 clicks ke saath bheja jaata hai. `c4` 100 par aata hai, aur screen turant 3 dikhati hai. Office ko ye 120 par pata chalta hai, poori ginti wali nayi line me.

## Samasya samjho

- Click ka minute uske kiye jaane ka samay tay karta hai, pahunchne ka samay kabhi nahi. Dheema network click ko doosre minute me na daale.
- Screen abhi ka sach padhti hai. Bill wo padhta hai jo bheja gaya, isliye office apna number hamesha samjha sakta hai.
- Bill ke liye late click aur fraud ek jaise events hain: koi ginti badli hai.

> **Note:** Poori ginti 2 baar pahunche to nuksaan nahi. Antar 2 baar pahunche to bill galat ho jaata hai.

## Hal tak pahuncho

### Example 1: ek click par do spans

Phone `p` 10 par click karta hai. 0 se 20 ka span us click ko hataata hai: 1 se 0. Phir 5 se 30 ka span aata hai. Click abhi bhi phone ki list me hota, to ginti -1 ho jaati.

**Kyun ye example?** Har gina hua click hatte hi list se nikal jaata hai, isliye wo ek hi baar hat sakta hai. Span hamesha rehta hai, isliye raaste me pada click bhi usse milta hai.

### Brute force

Clicks, spans aur bheji lines ki lists rakho, aur har sawaal par phir gino. 2000 calls par hi ye laakhon kadam hain.

### Optimal

Minute aur ad ke hisaab se do maps rakho: abhi ki ginti aur pichhli baar bheji ginti. Ek chhota method ginti badalta hai aur us jagah par nishaan lagata hai. `close` un nishaan wali jagahon ko dekhta hai jo ready hain, dono numbers milata hai, alag hon to bhejta hai, aur nishaan hataata hai. Jo ready nahi hain unka nishaan rehta hai.

## Code likho

Ek `Clicks` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per click, O(changed) per close hai aur extra space O(clicks) hai.

Aam galti: Band hue minute ko khatam maan lena. Asli system me phones der se jaagte hain aur fraud kai din baad milta hai, isliye bina corrections ka bill roz thoda galat hota hai.

**Jo sach hai use us se alag rakho jo tumne doosron ko bataya, aur jab dono alag hon tab bhejo.**
