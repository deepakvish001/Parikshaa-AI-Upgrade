## Samasya

**Vans ki kul doori aur depot 1 par na aane wale boxes nikaalo.**

```text
Input     Output
4 3       19 6
1 2 2
5 2 4
1 2 6 1
2 1 0 5
```

Depot 3 par 6 boxes hain aur jagah nahi, to wo 6 boxes 2 vans me 2 km le jaata hai, yaani 4 km. Depot 4 apna 1 box rakhta hai. Depot 2 ke paas 2 apne aur 6 aaye boxes hain, wo 1 rakh kar 7 ko 3 vans me 5 km bhejta hai. Depot 1 ke paas 1 + 7 = 8 hote hain, wo 2 rakhta hai aur 6 bahar reh jaate hain.

## Samasya samjho

- `parent[i]` aur `dist[i]` depot `i` se upar jaane wali ek road batate hain.
- `room[i]` me sirf wo boxes aa sakte hain jo depot `i` par hain: apne aur neeche se aaye.
- Vans har road ke liye alag gini jaati hain, us road ke saare boxes jama hone ke baad.

> **Note:** Depot ke numbers se koi order nahi milta, isliye order tree se hi nikaalna hoga.

## Hal tak pahuncho

### Example 1: galat branch par khaali shelf

Depot 1 ke do children hain. Child 2 par 9 boxes hain aur jagah nahi. Child 3 par koi box nahi aur 100 ki jagah hai. `k = 2` aur 3 km ki roads ke saath child 2 ke 9 boxes 5 vans me jaate hain, yaani 15 km. Child 3 ki jagah se kuch nahi badalta.

**Kyun ye example?** Jo solution poore subtree ke boxes se poori jagah ghata deta hai wo kahega ki kuch chalta hi nahi.

### Brute force

Har depot ke liye uska poora subtree dobara ghoomo. 40000 depots ki ek lambi chain me ye karib 800 million steps hain.

### Optimal

Depot kya bhejta hai ye sirf uske children par depend karta hai. Depot 1 se neeche ki taraf list banao aur use ulta padho. Har depot `up = max(0, have + received - room)` nikaalta hai, jawab me `ceil(up / k) · dist` jodta hai aur `up` parent ke received me daalta hai. Depot 1 par `up` doosra jawab hai. Har depot do baar dekha jaata hai.

## Code likho

Input padho, `moveReturns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:return-boxes-kept-on-the-way-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `up` ko negative hone dena. Negative number parent se boxes ghata dega, jaise khaali shelf upar ja sakti ho.

**Upar wahi le jao jo sach me chalta hai, aur har node par zero par rok do.**
