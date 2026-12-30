## Samasya

**Aisa timeout, tries ki ginti aur itne workers dhoondo ki dono ghanton me renewals safal hon aur office calls me na doobe.**

```text
Input
2
{"renewals": 20, "answers": {"calm": [[1, 90], [3, 8]], "slow": [[2, 60], [6, 20]]}, "success": {"calm": 99, "slow": 90}, "wait_s": 12, "office_rps": 32, "worker_price": 10, "budget": 800}
{"renewals": 20, "answers": {"calm": [[1, 90], [3, 8]], "slow": [[2, 60], [6, 20]]}, "success": {"calm": 99, "slow": 90}, "wait_s": 12, "office_rps": 30, "worker_price": 10, "budget": 800}

Output
{"timeout_s": 2, "tries": 3, "workers": 78}
success:ok wait:ok office:ok workers:ok cost:ok
null
no design
```

2 seconds aur 3 tries ke saath slow ghante me 93.6% safal hote hain. Office ko har second 31.2 calls milti hain, aur 62.4 workers busy hain, isliye 78 chahiye.

## Samasya samjho

- Timeout hui try muft nahi hai: office ko call gayi aur worker ne intezaar kiya.
- Aksar slow ghanta faisla karta hai, par calm ghante ka goal zyada ooncha ho sakta hai.
- Tries safalta aur load dono ko saath badhati hain.

> **Note:** Timeout bahut chhota bhi ho sakta hai: office aise jawab banata rehta hai jinka koi intezaar nahi kar raha.

## Hal tak pahuncho

### Example 1: wahi office, do timeout

Maan lo 50% calls ka jawab 2 seconds baad aata hai aur 50% ka 5 ke baad. Timeout 2 aur 3 tries ho to 87.5% safal hote hain, har ek me 1.75 calls. Timeout 5 ho to ek hi call hamesha safal hoti hai.

**Kyun ye example?** Yahan lamba intezaar sahi hai, kyunki jawab der se sahi, aate to hain. Kabhi na aate to intezaar sirf workers ko rokta.

### Brute force

Saare 60 timeouts, tries ki 6 gintiyan, aur budget me jitne workers aayein sab. Kaam karta hai, par daam ka kuch andaaza nahi deta.

### Optimal

Timeout ke liye sirf lists me likhe seconds maayne rakhte hain. Unke beech koi naya jawab nahi aata, jabki har fail hoti call worker ko zyada der rokti hai. Yaani zyada se zyada 12 timeouts aur tries ki 6 gintiyan. Har jode ke liye zyada busy ghanta lo, 80% se bhaag do aur upar round karo: itne workers. Jo jode baaki zarooratein poori karte hain, unme sabse kam workers wala rakho aur uska daam budget se milao.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows · tries) per case hai aur extra space O(1) hai.

Aam galti: Sirf calm ghanta dekhna. Wahan retry kam hota hai, par slow ghante me har doosri call ko uski zaroorat pad sakti hai, aur office ko logon se kahin zyada calls milti hain.

**Timeout tay karta hai ki tum bekaar me kitni der rukoge, aur tries ye ki pehle se dheeme office ko kitna dhakka doge.**
