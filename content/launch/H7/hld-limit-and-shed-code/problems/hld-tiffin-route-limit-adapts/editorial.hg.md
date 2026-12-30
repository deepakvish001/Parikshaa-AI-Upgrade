## Samasya

**Ek saath kitni calls open reh sakti hain, ye number sirf is baat se badlo ki jawab kitni der me aate hain.**

```text
Input       Output
14          a sent
2 4 10 50   b sent
ask 0 a     c refused
ask 0 b     d sent
ask 1 c     e sent
back 5 a    f sent
back 6 b    g refused
ask 7 d     h sent
ask 7 e     i refused
ask 7 f
ask 7 g
back 20 d
back 21 e
ask 22 h
ask 22 i
```

2 jaldi jawab limit ko 2 se 3 karte hain. `d` dheemi hai aur use wapas 2 kar deti hai. `e` bhi dheemi hai, par usi bheed ki hai, isliye wo sirf apni jagah khaali karti hai.

## Samasya samjho

- Dheema jawab pehla ishaara hai: server abhi chal raha hai, par wahan calls line me lagne lagi hain.
- Upar jaana dheere aur neeche aana jaldi, kyunki zyada calls ka nuksaan kam calls se bada hai.
- `low` thoda traffic chalta rakhta hai, isliye seekhne ke liye jawab hamesha aate rehte hain.

> **Note:** `start` ko ghadi nahi chahiye. Server ke baare me jo bhi pata hai wo `took` se aata hai.

## Hal tak pahuncho

### Example 1: ek pareshani, ek cut

`low` 1, `keep` 50 lo, aur maano `limit` 8 hai aur 8 calls open hain. Server pal bhar atakta hai aur saari 8 dheemi lautti hain. Pehli ek cut hai: `limit` 4, round 2. Baaki 7 ke paas token 1 hai, isliye wo sirf jagah khaali karti hain. Phir 4 nayi calls jaati hain.

**Kyun ye example?** Har jawab par cut hota to limit 4, 2, 1 ho jaati, aur ek second ki hichki ke baad app kai minute rengta rehta.

### Brute force

Saare starts aur jawab likho, aur har start se pehle din ko phir chalao. 2000 lines par ek faisle ke liye 2000 tak kadam lagte hain.

### Optimal

Limit, open calls, achhe jawab aur ek round number rakho. Cut round me 1 jodta hai, aur `start` wahi round token ki tarah lautata hai. `done` me pehle dekho ki app busy tha ya nahi, phir jagah khaali karo, phir token ki tulna karo. Uske baad hi `took` dekho. Kram zaroori hai: purana jawab bhi apni jagah khaali karta hai.

## Code likho

Ek `Limiter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(1) hai.

Aam galti: Har jaldi jawab ko gin lena. Raat me ek samay me 1 call hamesha jaldi lautti hai, aur limit `high` tak chadh jaati hai jabki itni calls ke saath server ko kisi ne parkha hi nahi. Subah poori bheed ek saath nikal padti hai.

**Sirf un jawabon se seekho jo abhi ki limit ke baare me kuch batate hain.**
