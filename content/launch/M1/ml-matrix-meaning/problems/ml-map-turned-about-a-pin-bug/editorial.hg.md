## Samasya

**Program ke chaar kaamon ko sahi kram mein rakho, taaki map pehle stretch ho aur phir apni pin ke chaaron taraf ghoome.**

```text
Input        Output
1            2.000000 1.000000
3            2.000000 3.000000
2 1 2 1 90   -1.000000 1.000000
2 1
3 1
2 4
```

Pin ke neeche ki jagah (2, 1) par rehti hai. Kharab program mein wo (-2, 2) par chali jaati hai.

## Samasya samjho

- Pin wo ek jagah hai jise koi stretch aur koi turn nahi hila sakta.
- Stretch map ke apne x aur y ki taraf hota hai, isliye wo turn se pehle aata hai.
- Yahan jagahein rows hain, isliye ghumane wala table daayein taraf aata hai aur palta hua hota hai.

> **Note:** Office ka note dono galtiyan pakadne ke liye kaafi tha. (0, 0) par pin aur bina stretch wala test ek bhi nahi pakadta.

## Hal tak pahuncho

### Example 1: sadak ka ek kona

Pin (1, 0), stretch 3 aur 1, turn 90 degrees, jagah (2, 0). Pin ghatao: (1, 0). Stretch: (3, 0). Turn: (0, 3). Pin jodo: (1, 3).

**Kyun ye example?** Chaaron kaam numbers badalte hain, isliye galat kram turant dikhta hai.

### Brute force

x aur y ke liye ek ek formula likho aur har jagah par lagao. Ye sahi hai, par Python mein loop dheema hai aur chaar kaam chhup jaate hain.

### Optimal

Pin ghatao, stretch se multiply karo, ghumao, pin jodo. Kharab program pin ko turant wapas jod deta hai, jisse pehla kaam mit jaata hai, aur stretch sabse aakhir mein karta hai. Saara kaam poore arrays par hota hai.

## Code likho

Input padho, `turn_about_pin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf pin theek karna. Stretch barabar hon to tab sab sahi lagta hai, kyunki barabar stretch aur turn aapas mein jagah badal sakte hain.

**Centre ko ghar lao, kaam wahin karo, aur use wapas le jao.**
