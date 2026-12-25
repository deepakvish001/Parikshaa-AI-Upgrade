## Samasya

**Ek machine jo har p-ve din aaram karti hai, uske liye orders chuno taaki kul paisa sabse zyada ho.**

```text
Input   Output
4 3     90
1 20
2 30
3 50
4 10
```

p = 3 par din 1, 2 aur 4 working days hain. 30, 50 aur 10 wale orders fit hote hain, 90 rupaye.

## Samasya samjho

- Har order ko `d` tak (d samet) ek working day chahiye.
- `p` ke multiple wale din kuch nahi dete.
- Order chhodne ka koi nuksaan nahi.

> **Note:** Din `d` tak `d - d // p` working days hain, to `d` ya pehle aakhri din wale orders isse zyada nahi ho sakte.

## Hal tak pahuncho

### Example 1: zyada paise wala late order

p = 5 aur orders (1, 4), (2, 6), (2, 9) lo. 4 lo, phir 6. Teesre order se do din ke liye teen orders ho jaate hain, to sabse chhota 4 hatao. Jawab 15.

**Kyun ye example?** Isse dikhta hai ki behtar order aane par pehle ka faisla waapas liya ja sakta hai.

### Brute force

Orders ka har set try karo aur uske din check karo. 50000 orders me sets ki ginti soch se bahar hai.

### Optimal

Orders ka set tabhi ho sakta hai jab har din `d` ke liye `d` tak aakhri din wale orders, `d` tak ke working days se zyada na hon. Orders ko aakhri din ke kram se lo. Paisa min-heap me daalo. Agar heap `d - d // p` se bada ho gaya, to sabse chhota paisa nikaalo. Naya order kisi purane ko ya khud ko bahar kar sakta hai. Heap ka jod hi jawab hai.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-orders-machine-rest-da-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `d` ko hi working days samajhna aur aaram ke din bhool jaana.

**Deadline wale sawaalon me sab lo, aur jagah na ho to sabse sasta chhod do.**
