## Samasya

**Gaayein badalti rahen to herd ki ranking kaise rakhen, jab `equals` aur `compareTo` ek jaisa maanen?**

```text
Input              Output
6                  YES
add 2 7 10         YES
add 1 9 10         1 9 10
best               YES
milk 2 7 12        2 7 12
best               2 2
twin 1 1 5 1 1 6
```

Dono gaayein litres mein barabar hain, to shed 1 pehle. Gaay (2, 7) ko 12 karne par wo aage aa jaati hai. Twins ka naam ek hai par litres nahi, isliye dono sets ke liye wo alag objects hain.

## Samasya samjho

- `HashSet` `hashCode` aur `equals` use karta hai; `TreeSet` sirf `compareTo`.
- Gaay `(shed, tag)` se milti hai, par rank pehle litres se hoti hai.
- Fail hui command kuch nahi badalti.

> **Note:** gaay ka naam aur `Cow` object ki equality do alag sawaal hain.

## Hal tak pahuncho

### Example 1: jagah badalna

(4, 1) 6 litre aur (4, 2) 8 litre ke saath daalo: best (4, 2) hai. Ab (4, 2) ka doodh 2 hua. Use set se nikalo, 2 likho, wapas daalo: best (4, 1) hai. (4, 1) ko shed 3 mein bhi aise hi le jao, aur naam wale map ki entry bhi badlo.

**Kyun ye example?** order mein use hone wale dono fields ek baar badalte hain.

### Brute force

List rakho, har naam ke liye usme dhoondo aur `best` ke liye poori chalo. Sahi hai, par 30000 gaayein aur 30000 sawaal lagbhag ek arab comparisons ban jaate hain.

### Optimal

`compareTo` litres ko ulta, phir shed, phir tag compare karta hai, isliye 0 tabhi aata hai jab teeno match hon; `equals` aur `hashCode` bhi yahi teen use karte hain. Naam se gaay ka `HashMap` turant gaay deta hai, aur `TreeSet` `first` se best. `milk` aur `move` mein gaay ko purane fields rehte set se nikalo, badlo aur phir daalo. `move` purani map key hata kar nayi bhi daalta hai.

## Code likho

Ek `Herd` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: sirf litres compare karna, jisse barabar wali gaayein chupchaap gayab ho jaati hain, ya gaay tree ke andar rehte naye litres likhna, jiske baad tree use dhoond nahi paata.

**Har collection ke liye same ki ek hi definition, aur key ko chhune se pehle bahar nikalo.**
