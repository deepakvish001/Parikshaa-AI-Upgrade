## Samasya

**Kaunse patches, kis order mein, purane screen tree ko naye mein badalte hain?**

```text
Input               Output
3 4                 3
0 farm - a          MOVE /rice 1
1 field rice wet    TEXT /rice ripe
1 field corn dry    INSERT /#0 2
0 farm - a
1 field corn dry
1 field rice ripe
1 shed - a
```

Root par pehle naam `rice` aur `corn` hain, aur baad mein `corn`, `rice`, `#0`. Kuch remove nahi hota. `corn` ka purana index 1 hai, `rice` ka 0 hai isliye wo move hota hai, phir uska text badalta hai, aur `#0` index 2 par insert hota hai.

## Samasya samjho

- Naam sirf ek parent ke andar chalta hai; doosre node ke neeche wahi key doosra child hai.
- Bina key wale children apne beech hi gine jaate hain, isliye naya keyed sibling unka naam nahi badalta.
- `MOVE` order ki baat hai, sirf index ki nahi.

> **Note:** `REPLACE` ke baad andar kuch compare nahi hota, kyunki poora hissa dobara banta hai.

## Hal tak pahuncho

### Example 1: pedon ki nayi line

Purane children `x`, `y`, `z`; naye `w`, `x`, `z`, `y`. `w` naya hai: index 0 par insert. `x` ka purana index 0 hai, to `last` 0. `z` ka purana index 2 hai, to `last` 2. `y` ka purana index 1 hai, 2 se chhota, isliye wo index 3 par move hota hai. `x` aur `z` move nahi hote, chahe unke index badle.

**Kyun ye example?** aage ek insert se teen moves nahi banne chahiye.

### Brute force

Har naye child ke liye sab purane children mein naam dhoondho. Ek node ke lagbhag 1500 children ho sakte hain, to ek node par bees lakh se zyada checks.

### Optimal

Ek function likho jo children ko naam de, phir do same nodes ka recursive visit. Tag check karo, phir value. Purane naam `Map` mein aur naye naam `Set` mein daalo, removals batao, phir `last` ke saath naye children par chalo. Har node ek baar dekha jaata hai.

## Code likho

Input padho, `diff` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: bina key wale child ko sab children ke index se number dena, jisse ek naya keyed sibling use removed aur inserted dikha deta hai.

**Pehle naam se jodo, phir bas ye poochho ki order ab bhi sahi hai ya nahi.**
