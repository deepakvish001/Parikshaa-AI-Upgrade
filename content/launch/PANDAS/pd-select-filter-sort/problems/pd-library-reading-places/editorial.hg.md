## Samasya

**Page counts ke ek column se har reader ko chaar tarah ke rank kaise dein?**

```text
Input        Output
1            2,2,2.0,2 1,1,1.0,1 3,3,3.0,3
3
120 300 90
```

Saare page counts alag hain, isliye koi tie rule lagta hi nahi aur har certificate ke chaaron fields mein ek hi number aata hai.

## Samasya samjho

- Chaaron numbers sabse bade page count se ginte hain.
- Wo tabhi alag hote hain jab page counts barabar hon.
- Jawab naam likhane wale order mein rehta hai.

> **Note:** `shelf` mein gap nahi hota, jabki `place` tie ke baad kood jaata hai.

## Hal tak pahuncho

### Example 1: teen barabar readers

Pages 10, 70, 70, 70 lo. 70 wale teen positions 1, 2 aur 3 par hain: place 1, shelf 1, share 2.0, tokens row order mein 1, 2, 3. 10 wala position 4 par hai: place 4, shelf 2, share 4.0, token 4.

**Kyun ye example?** teen barabar values par har method saaf alag result deta hai.

### Brute force

Readers ko pages se bade se chhote sort karo, ties mein naam likhane ka order rakho. Har page value ki pehli aur aakhri position aur pehle aayi alag values ki ginti note karo. Chaaron numbers inse nikal aate hain. Ye sahi hai par har dictionary dhyan se sambhalni padti hai.

### Optimal

`rank` ye seedha karta hai. `ascending=False` do taaki sabse badi value ko 1 mile. `method="min"` place deta hai, `"dense"` shelf, `"average"` share aur `"first"` token. `rank` ka result usi index wala float column hai, isliye chaaron columns row se row milte hain aur kuch sort nahi karna padta.

## Code likho

Input padho, `certificate_numbers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: `ascending=False` bhool jaana, ya jahan bina gap wali ranking chahiye wahan `min` lagana.

**Pehle tie ka rule shabdon mein bolo, phir wahi kehne wala `method` chuno.**
