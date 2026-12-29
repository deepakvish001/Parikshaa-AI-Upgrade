## Samasya

**Urgent ke workers, shared workers aur bulk piece ka size aise chuno ki dono vaade tikein aur daam budget me rahe.**

```text
Input
2
{"arrivals": [[0, 2], [2, 0], [0, 0], [1, 0], [0, 0], [2, 0]], "bulk_work": 6, "open_time": 1, "urgent_limit": 2, "bulk_limit": 12, "urgent_price": 15, "shared_price": 20, "budget": 55}
{"arrivals": [[0, 2], [2, 0], [0, 0], [1, 0], [0, 0], [2, 0]], "bulk_work": 6, "open_time": 1, "urgent_limit": 2, "bulk_limit": 15, "urgent_price": 15, "shared_price": 20, "budget": 40}

Output
{"urgent_only": 1, "shared": 2, "piece": 6}
urgent:ok bulk:ok cost:ok
{"urgent_only": 1, "shared": 1, "piece": 6}
urgent:ok bulk:ok cost:ok
```

Dono shared workers 7 minute tak bundles me busy rehte hain. Urgent reports samay par sirf alag rakha worker bhej sakta hai.

## Samasya samjho

- Queue me sabse aage hona tab tak kaam nahi aata jab tak koi worker khaali na ho.
- Sirf-urgent worker hamesha paas hota hai, par jab kuch urgent na aaye to khaali baitha rehta hai.
- Ek bundle ke pieces kai workers saath saath bhej sakte hain.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design ke saath wahi subah chalata hai.

## Hal tak pahuncho

### Example 1: piece se kaam kaise badalta hai

Maan lo bundle me 12 minute ka kaam hai aur kholne me 2 lagte hain. Ek hi piece me wo worker ko 14 minute rokta hai. 4 ke pieces me 3 guna 6, yaani 18 minute ka kaam hai, par worker 6 ke baad wapas hai. 1 ke pieces me 36 lagte hain.

**Kyun ye example?** Chhote pieces jaldi wapsi khareedte hain aur badle me kaam badhate hain. Us zyada kaam ke liye ek aur worker lag sakta hai.

### Brute force

Workers ke 31 guna 30 jode, 30 pieces ke saath, 27,900 design hain, aur ek subah me saikdon kaam hote hain.

### Optimal

Do hisaab zyadatar jodon ko bina chalaye hata dete hain. Minutes ke kisi bhi tukde ki saari urgent reports maujood haathon me samaani chahiye, aur saare pieces, kholne ke samay ke saath, shared haathon me. Baaki jodon ko daam ke kram me lagao aur har ek ko har piece ke saath chalao. Pehla tikne wala design sabse sasta hai. Koi number baaki do se pehle tay nahi ho sakta: chhota piece ek sirf-urgent worker bacha sakta hai ya ek shared worker badha sakta hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(pairs left · bulk_work · minutes) hai aur extra space O(jobs waiting) hai.

Aam galti: Har queue ko apne alag workers dekar unhe jod dena. Bulk queue beech me khaali jagah chhodti hai jisme shared workers urgent reports bhej sakte hain.

**Priority tay karti hai ki agla kaun hai, par jaldi sirf khaali worker se hoti hai: kuch workers alag rakho, ya lambe kaam chhote rakho.**
