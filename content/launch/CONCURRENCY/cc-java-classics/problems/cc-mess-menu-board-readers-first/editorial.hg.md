## Samasya

**Bahut readers board ko share karein aur writer ko board akela mile, aur wait karte readers ko writers se pehle mauka mile: kaise?**

```text
Input   Output
4       1 0 0 0
R+      1 0 0 1
W+      0 1 0 0
R-      0 0 0 0
W-
```

Sample 1 mein writer tab aata hai jab ek reader andar hai, isliye wo wait karta hai. Reader jaata hai to board khaali hai aur koi reader wait nahi kar raha, to writer andar jaata hai.

## Samasya samjho

- Readers sirf us writer ke liye rukte hain jo abhi board par hai.
- Writer teen cheezon se rukta hai: andar writer, andar readers, ya wait karte readers.

> **Note:** Sirf andar walon ki ginti kaafi nahi; wait karte readers ki ginti bhi chahiye.

## Hal tak pahuncho

### Example 1: writer ke peeche readers

Ek writer board par hai. Do readers aakar wait karte hain, phir ek aur writer aata hai aur wait karta hai. Pehla writer jaata hai: `writing` false ho jaata hai aur sab jaagte hain. Agar doosra writer pehle lock le le, to use `waitingReaders` 2 dikhta hai aur wo phir so jaata hai. Dono readers andar jaate hain.

**Kyun ye example?** Isse dikhta hai ki threads kis order mein jaagte hain, isse fark nahi padna chahiye.

### Brute force

Poori visit par ek lock lagana safe hai, par board par ek hi reader reh paata hai, to statement ka rule turant toot jaata hai.

### Optimal

Ek monitor se teen values bachao: andar readers, writing flag, aur wait karte readers. Reader khud ko wait mein ginta hai, koi likh raha ho to loop karta hai, phir andar ginta hai. Writer tab tak loop karta hai jab tak teeno mein se koi zero nahi hai. Jagane ke liye `notifyAll()` chahiye, kyunki `notify()` kisi writer ko jaga sakta hai jo wapas so jaaye aur readers sote reh jaayein. Aakhri reader aur har writer jaate waqt sabko jagata hai.

## Code likho

Ek `MenuBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: Naye readers ko is liye rokna ki koi writer wait kar raha hai. Wo doosra rule hai, jisme writers pehle jaate hain.

**Pehle tay karo kaun pehle jaayega, phir use writer ya reader ki `while` condition mein likho.**
