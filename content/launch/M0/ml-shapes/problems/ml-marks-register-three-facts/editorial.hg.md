## Samasya

**Har array ke liye batao ki usme kitni axis hain, har axis kitni lambi hai, aur kul kitne numbers hain.**

```text
Input                          Output
3                              2 (2,3) 6
[[72, 65, 90], [58, 81, 77]]   1 (4,) 4
[40, 55, 61, 98]               0 () 1
35
```

Pehle array mein rows aur columns hain, yaani 2 axis. 2 rows hain aur har ek mein 3 marks: shape `(2,3)` aur size 6.

## Samasya samjho

- Pehle number se pehle jitne opening brackets hain, wahi `ndim` hai.
- Sabse bahar wale brackets shape ka pehla number dete hain.
- `(4,)` ek axis wala shape hai. Comma sirf Python ko batata hai ki ye tuple hai.

> **Note:** Machine learning code ki lagbhag har galti pehle galat shape ban kar dikhti hai. Ye teen baatein padhna sabse tez jaanch hai.

## Hal tak pahuncho

### Example 1: do exam halls

`[[[3, 8]], [[6, 1]]]` teen brackets se shuru hota hai, isliye ndim 3 hai. Bahar wali list mein 2 cheezein hain, har ek mein 1 row, aur har row mein 2 marks. Shape `(2,1,2)` hai aur size 2 x 1 x 2 = 4.

**Kyun ye example?** Sirf 1 jagah wali axis aasani se chhoot jaati hai, par wo bhi axis gini jaati hai.

### Brute force

Lists ko level dar level kholo, unki lambai likho, phir har number gino. 20,000 numbers ke liye ye 20,000 steps hain.

### Optimal

NumPy array apna shape saath lekar chalta hai. `ndim` shape ki lambai hai aur `size` uske numbers ka guna, isliye teeno turant mil jaate hain, array kitna bhi bada ho. Scalar ka shape khaali hai, aur kuch bhi na ho to guna 1 hota hai.

## Code likho

Input padho, `three_facts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `len(a)` ko size maan lena. Table ke liye wo sirf rows ki ginti deta hai, aur scalar par error dekar ruk jaata hai.

**Array ke saath hisaab karne se pehle uska shape dekho.**
