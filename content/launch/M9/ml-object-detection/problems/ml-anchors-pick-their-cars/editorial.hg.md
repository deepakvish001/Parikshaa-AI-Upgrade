## Samasya

**Har anchor ko car, background ya "chhoda hua" do, aur dekho ki jo car kisi anchor ko chhooti hai usne apna sabse achha anchor maanga ho.**

```text
Input         Output
1             0 -2 1 -1
4 2 0.3 0.7   1 1
0.8 0.1
0.5 0.2
0.1 0.4
0 0.2
```

Car 1 kabhi 0.7 tak nahi pahunchti. Uski sabse badi value anchor 2 par 0.4 hai, isliye step 2 use wo anchor deta hai jise step 1 ne chhod diya tha.

## Samasya samjho

- Step 1 rows mein padhta hai, step 2 columns mein.
- `high` ke barabar value match hai, aur `low` ke barabar value background nahi hai.
- Step 2 us car se anchor le sakta hai jise step 1 ne diya tha.

> **Note:** Jo anchors pakke nahi hain unhe jaan kar chhoda jaata hai. Box mein aadhi car ho to wo na car ka achha udaharan hai na khaali jagah ka.

## Hal tak pahuncho

### Example 1: paas paas khadi do cars

Lines 0.3 aur 0.7 hain. Anchor 0 ka cars ke saath overlap 0.6 aur 0.5 hai, anchor 1 ka 0.1 aur 0.2. Step 1 se -2 aur -1 milta hai. Dono cars ko anchor 0 chahiye. Car 0 ka 0.6 hai aur wo jeetti hai, isliye result 0 aur -1 hai, ginti 1 aur 0.

**Kyun ye example?** Isse dikhta hai ki ant mein kisi car ke paas ek bhi anchor na ho, ye bhi ho sakta hai.

### Brute force

Har anchor ke liye use chahne wali cars jama karo aur unmein se chuno. Ye saaf hai, par poori table par Python ke loops asli photos par dheeme hain.

### Optimal

Har row ki sabse badi value se step 1 saare anchors ke liye ek saath ho jaata hai. Step 2 ke liye har car ka sabse achha anchor aur value nikalo, zero wali hatao, aur cars ko badhti value se sort karo, barabar hone par bada index pehle. Isi kram mein likho: baad ki likhai pehli ko badal deti hai, isliye haqdaar car rehti hai.

## Code likho

Input padho, `match_anchors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(A * G + G log G) hai aur extra space O(A + G) hai.

Aam galti: Bhool jaana ki zeros ke column ka `argmax` 0 hota hai. Tab jo car kuch nahi chhooti wo anchor 0 chura legi.

**Likhai takra sakti ho to aise sort karo ki sahi wali ant mein aaye.**
