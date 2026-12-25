## Samasya

**Baar baar bajne wali ghantiyon ke times kaise doge jab unki list ka koi ant nahi?**

```text
Input   Output
2 1 3   2:1 5:2 8:1
2 3     1:1 5:1
5 5     10:1 11:1
1 4
1 3
2 2
1 2
```

Lane 1 mein pehli ghanti 2, 5, 8 par aur doosri 5, 10 par bajti hai. Minute 5 ek hi value hai, count 2 ke saath. Aakhri request 10 aur 11 se aage chalti hai.

## Samasya samjho

- Har lane ka apna generator hai, to ek se lene par doosra aage nahi badhna chahiye.
- Request theek `k` values leti hai; generator ko `k` pehle se pata nahi hota.

> **Note:** khaali minutes par koi kharcha nahi hona chahiye, kyunki gap ek arab tak ho sakta hai.

## Hal tak pahuncho

### Example 1: do ghantiyan jo milti hain

Ghantiyan `(1, 2)` aur `(3, 3)` lo. Heap mein 1 aur 3 hain. 1 pop karo, 3 push karo, aur `(1, 1)` yield karo. Ab dono entries 3 hain: dono pop karo, 5 aur 6 push karo, aur `(3, 2)` yield karo. Function ab `yield` par soya rehta hai jab tak caller dobara na maange.

**Kyun ye example?** isse dikhta hai ki barabar minute wali sab ghantiyan value dene se pehle gin li jaati hain.

### Brute force

Har value ke liye saari ghantiyan dekho, last minute ke baad har ek ka pehla ring nikalo, aur sabse chhota lo. Ye sahi hai, par har value ke liye har ghanti chhoota hai. Minute minute chalna aur bura hai: bade gaps par ghanton lagte hain.

### Optimal

Heap mein har ghanti ki ek entry `(next_time, gap)` rakho. Sabse chhota time upar hota hai. Us time ki har entry pop karo, `time + gap` ke saath wapas daalo, ginti karo, aur pair `yield` karo. `while True` loop safe hai kyunki `yield` use agli maang tak rok deta hai.

## Code likho

Input padho, `rings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total rings * log a) hai aur extra space O(a) hai.

Aam galti: kisi limit tak ke ring times list mein banana; koi limit kaafi nahi hoti, aur list ka zyaadatar hissa kabhi use nahi hota.

**Endless sequence generator mein rakho, aur rukna kab hai ye lene wala tay karta hai.**
