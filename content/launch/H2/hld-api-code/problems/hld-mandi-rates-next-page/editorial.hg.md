## Samasya

**Wo rows lautao jo reader ki dekhi aakhri row ke baad aati hain, aur ek string jo agli call ke liye is jagah ka naam bataye.**

```text
Input        Output
11           ravi 2 1 more
2            ravi 3 5 more
add 1 2100   ravi 4 end
add 2 2400
add 3 2100
add 4 1900
add 5 2100
first ravi
del 2
add 6 2500
next ravi
next ravi
```

Ravi ka pehla page row 1 par khatam hota hai, price 2100. Us jagah ke baad usi price wali 3 aur 5 aati hain, phir 4. Row 6 mehngi hai, isliye wo upar hai.

## Samasya samjho

- Cursor kram me ek jagah ka naam hai. Wahan jo row thi uska ab hona zaroori nahi.
- Kram poora hona chahiye: koi do rows barabar na rahein, warna jagah saaf nahi hoti. Id ise tay karti hai.
- `None` abhi ke ant ko batata hai, isliye reader ko ek aur khaali page nahi maangna padta.

> **Note:** Cursor reader ke paas jaata hai aur wapas aata hai, isliye jo reader app band kar de uske liye server kuch nahi rakhta.

## Hal tak pahuncho

### Example 1: ek hi price ki teen rows

`size` 1 lo aur rows 4, 6 aur 9, sab ka price 800. Pehla page 4 dikhata hai aur cursor `800:4` hai. Ab row 4 delete hoti hai aur row 5 price 800 par judti hai. Agla page price 800 aur id 4 ke baad ka pehla pair leta hai: yaani row 5, phir 6, phir 9.

**Kyun ye example?** Akela price hota to list row 4 ke baad khatam ho jaati, aur khud row 4 ko dhoondhne par kuch nahi milta.

### Brute force

Page ki har jagah ke liye poori table dekho. 2000 rows aur 50 jagah par ek page ke liye 100000 comparisons lagte hain.

### Optimal

Har row ko ek key banao, minus price aur phir id, taaki list seedhi badhti hui ho. Cursor ki key se badi keys rakho, unme se `size` kaato, aur dekho ki koi aur bachi hai ya nahi. Asli database me price aur id ka index seedha us key par jaata hai, isliye page 500 ka daam page 1 jitna hi hai.

## Code likho

Input padho, `page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per page hai aur extra space O(n) hai.

Aam galti: Ginti se page banana, "40 chhodo, 20 lo". Shaant table wale har test me ye chalta hai, aur mandi ki subah ki bheed me rows dohraata aur khota hai.

**Cursor ek poore kram me jagah rakhta hai, kabhi ginti nahi aur kabhi aisi row nahi jiska zinda hona zaroori ho.**
