## Samasya

**Parcel customer tak sabse jaldi kis minute pahunchega, aur milne ka point batao.**

```text
Input   Output
4 3     10 2
1 4 3
1 2 4
2 4 1
2 3 6
```

Point 2 par dono minute 4 tak aa jaate hain, aur point 3 tak 6 aur, total 10. Point 3 barabar deta hai, aur point 1 5 + 10 = 15.

## Samasya samjho

- Riders ek saath chalte hain, to milna baad wale ke aane par hota hai.
- Handover ke baad Meena ruk jaati hai aur Farhan aage jaata hai.
- Koi point dono ke liye pahunch layak aur c se juda na ho to jawab `-1` hai.

> **Note:** Streets two-way hain, to x se c ka time c se x ke barabar hai.

## Hal tak pahuncho

### Example 1: sabse jaldi wala milna best nahi

Triangle lo: riders 1 aur 2 par, teesra point 3. 1-2 me 8, 1-3 me 5, 2-3 me 5, aur c 3 hai. 3 par milne se 5 + 0 = 5. 1 par milne se 8 + 5 = 13.

**Kyun ye example?** Isse dikhta hai ki wait karne par bada time lagta hai, dono ka jod nahi.

### Brute force

Teeno times saari streets se behtar karke nikaalo, phir saare points aazmao.

### Optimal

Meeting point x ke liye parcel c par baad wale arrival plus x se c ke safar par pahunchta hai. Teeno shortest times hain, to Dijkstra teen baar chalao. Phir har point ek baar check karo aur pehla sabse chhota rakho.

## Code likho

Input padho, `handover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-riders-handover-point-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: dono riders ke times jodna, ya sabse jaldi milna chun kar aage ka safar bhool jaana.

**Jo kaam saath hote hain unka bada lo, aur jo ek ke baad ek hote hain unhe jodo.**
