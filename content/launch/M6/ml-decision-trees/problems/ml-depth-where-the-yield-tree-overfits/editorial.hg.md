## Samasya

**Har depth par kati tree ka training error aur naye kheton ka error nikalo, aur naye kheton ke liye sabse achhi depth chuno.**

```text
Input           Output
1               118.000000 54.666667 4.666667
5 1 3 2         50.000000 5.000000 90.000000
0 50 1 2 30     1
-1 0 -1 -1 20
0 80 4 3 35
-1 0 -1 -1 50
-1 0 -1 -1 30
40 22
70 31
90 47
60 36
95 38
```

Naye kheton ke errors 50, 5 aur 90 hain, isliye depth 1 sabse achhi hai, jabki training error 4.666667 tak girta hi jaata hai.

## Samasya samjho

- Jo khet jaldi leaf par pahunch gaya, wo aage ki saari depths ke liye wahi value rakhta hai.
- $D$ tree ka hai, kheton ka nahi: depth ginti hai chahe wahan koi na jaaye.
- Sabse achhi depth sirf naye kheton se milti hai.

> **Note:** Jab values training ke mean hon, har gehra kadam training error ko sirf ghata sakta hai. Isliye wo kabhi nahi bata sakta ki kahan rukna hai.

## Hal tak pahuncho

### Example 1: ek chhota safar

Ek khet root 30, phir 35, phir leaf 30 par jaata hai, aur asli yield 36 hai. Depth 0, 1, 2 par squared errors 36, 1, 36 hain. Depth 3 par bhi wo leaf par hi hai, isliye error 36 rehta hai.

**Kyun ye example?** Ek hi khet dono baatein dikhata hai: safar wahin se aage badhta hai, aur leaf use rok leta hai.

### Brute force

Har depth ke liye har khet ko phir root se chalao. Depth 200 ki tree par ye zaroorat se karib 100 guna kaam hai.

### Optimal

Ek array mein har khet ka abhi ka node rakho. `value[node]` padho, error likho, phir array indexing se saare khet ek level neeche le jao; leaf wale wahin rahein. Saath mein tree ke levels ke nodes bhi dekhte raho taaki pata ho kab rukna hai. Ek hi safar saari depths de deta hai.

## Code likho

Input padho, `errors_by_depth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) · D + nodes) hai aur extra space O(n + m + nodes) hai.

Aam galti: Leaf ke `-1` ko index ki tarah use hone dena. NumPy use aakhri node samajhta hai, koi error nahi deta, bas numbers galat hote hain.

**Training error batata hai tree kitna yaad rakhti hai; kitni gehri ho, ye sirf anjaan khet batate hain.**
