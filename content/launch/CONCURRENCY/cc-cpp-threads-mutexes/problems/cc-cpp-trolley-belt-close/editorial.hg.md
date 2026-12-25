## Samasya

**Seemit size ka belt kaise banayein jise threads ke wait karte hue bhi close kiya ja sake?**

```text
Input           Output
1               3 24 ok 2 2 1
2 1 1 3 7 8 9
```

Ek loader aur ek porter 7, 8 aur 9 order mein le jaate hain, sum 24. Porter na ho to belt sirf do leta hai, teesri loader call close ke baad `false` deti hai, aur do parcels phir bhi nikaale jaate hain. Wait karte ek porter ko `false` milta hai.

## Samasya samjho

- Pehle do numbers aur shabd normal din se aate hain.
- Agle do band bhare belt se, aur aakhri khaali belt se.

> **Note:** kai loaders hon to kaunse parcels andar jaayenge ye tay nahi, par kitne ye tay hai.

## Hal tak pahuncho

### Example 1: bhara belt close karna

Ek ki jagah aur do loaders lo. Loader A parcel rakhta hai aur lautta hai. Loader B belt bhara paata hai aur so jaata hai. Ab `close` chalta hai aur B ko jagata hai, jo flag dekh kar `false` deta hai. Baad mein porter `pop` call karta hai: belt closed hai par khaali nahi, to porter ko parcel milta hai. Agli call khaali paati hai aur `false` deti hai.

**Kyun ye example?** isme dono rules chahiye, naye parcels mana karna aur purane rakhna.

### Brute force

Saadi queue ko mutex se bachao aur threads ko kuch badalne tak loop karne do. Ye processor jalaata hai aur din ke ant ka jawab phir bhi chahiye.

### Optimal

Queue, ek `closed` flag, ek mutex aur do condition variables rakho, ek jagah ke liye aur ek maal ke liye. `push` jagah ya close ka wait karta hai, aur closed ho to mana karta hai. `pop` maal ya close ka wait karta hai, aur queue khaali ho tabhi haar maanta hai. Har safal kaam doosri taraf ke ek thread ko jagata hai. `close` sabke liye jawab badalta hai, isliye dono par `notify_all` karta hai.

## Code likho

Ek `ParcelBelt` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(cap) hai.

Aam galti: `closed` set hote hi `pop` se `false` dena, jisse belt par rakha saaman phenk diya jaata hai.

**Close ka matlab naya kaam nahi, na ki koi kaam nahi.**
