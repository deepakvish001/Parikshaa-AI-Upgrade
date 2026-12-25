## Samasya

**Har start ke liye us walk ka aakhri camp batao jo hamesha sabse badi side leti hai aur wapas nahi mudti.**

```text
Input   Output
5       4 4 1 1 1
1 2
2 3
3 4
3 5
```

Camp 1 se walk 1, 2, 3, 4 hai. Camp 3 se 3, 2, 1 hai, kyunki camp 2 wali side me do camp hain.

## Samasya samjho

- Raaste ka size us paar ke camps ki ginti hai.
- Walk ke dauran sizes nahi badalte; bas jis raaste se aaye wo choice se hat jaata hai.
- To ek situation matlab ek camp aur wo neighbour jahan se aaye.

> **Note:** Aise `2(n - 1)` tak pairs hain, aur star me har ek ke liye sab neighbour dekhna mehenga padta hai.

## Hal tak pahuncho

### Example 1: ek lambi arm aur ek chhoti arm

Line 1, 2, 3 lo aur camp 1 par ek extra camp 4. Camp 1 se camp 2 wali side me 2 camp hain aur camp 4 wali me 1. To jhund 2, phir 3 jaata hai. Camp 2 se camp 1 wali side me 2 camp hain, to wo 1, phir 4 jaata hai.

**Kyun ye example?** Dono start ulti disha me chalte hain, isliye sirf ek rooted direction kabhi kaafi nahi.

### Brute force

Har start se walk chalo. 60000 camps ki line par har walk kam se kam 30000 step ki hai, kul lagbhag 2.7 billion.

### Optimal

Tree ko camp 1 par root karo aur subtree sizes gino. Child wali side ka size child ka size hai; parent wali side ka size `n` minus apna size. Har camp ke best do neighbour rakho. Agar best wale se aaye ho to second lo; warna best lo, chahe kahin se bhi aaye. To har camp ke bas do states hain. States par chalte raho jab tak koi pata wala na mile ya walk ruk jaaye, phir raaste ke har state ko wahi end de do.

## Code likho

Input padho, `stopCamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:herd-stops-after-big-side-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf children dekhna, ya bhool jaana ki parent wali side sabse badi ho sakti hai.

**Jab sirf excluded neighbour matter kare, to top do rakho aur har node ke states do reh jaate hain.**
