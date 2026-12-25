## Samasya

**Subah ka stock, delivery aur sales ek table mein tay order se kaise jodein?**

```text
Input     Output
1         2
2 2 2     atta 10 5 3 12
atta 10   dal 4 1 5 0
dal 4
atta 5
dal 1
atta 3
dal 5
```

Dono items teeno tables mein hain, isliye atta 12 par aur dal 0 par khatam hota hai.

## Samasya samjho

- Result ka index item ka naam hai, aur uska order statement ne tay kiya hai.
- Entry na ho to matlab 0, aur har column poora number rehta hai.

> **Note:** 0 bacha item hataya nahi jaata.

## Hal tak pahuncho

### Example 1: ek naya item

Stock `pen 3` hai, delivery `cap 2, pen 1`, sold `cap 1`. Order pen, phir naya item cap. Reindex se before 3, 0; in 1, 2; sold 0, 1 aata hai. To after 4 aur 1 hai.

**Kyun ye example?** isme naya item hai, aur aisi table bhi jisme ek item nahi.

### Brute force

Items ko order mein likho, phir har ek ko teeno tables mein dhoondho. Sahi hai, par har item ke liye search dohraata hai.

### Optimal

Har table ko item se index ki hui `Series` banao. Jodne se pehle index tay karo: stock ka index, aur uske peeche delivery ke wo naam jo usme nahi hain. Phir `fill_value=0` wala `reindex` barabar lambai ke teen columns deta hai jinme gap nahi, isliye wo integers rehte hain. Aakhri column seedha column arithmetic hai.

## Code likho

Input padho, `day_end` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a + b + c) hai aur extra space O(a + b) hai.

Aam galti: pehle jodna aur baad mein `fillna(0)` karna, jisse `5.0` jaise floats reh jaate hain.

**Pehle index tay karo, phir har column ko us par lao.**
