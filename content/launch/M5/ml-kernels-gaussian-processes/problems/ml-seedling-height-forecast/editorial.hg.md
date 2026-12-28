## Samasya

**Wo strength chuno jiske forecasts ek ek karke bahar rakhi rows par sabse achhe hon, phir usse naye paudhon ka forecast karo.**

```text
Input           Output
1               1.000000 2.250000
4 1 2 2 1.000   7.000000 3.000000
1.000 3.000
1.000 8.000
1.000 8.000
9.000 2.000
9.000 2.000
1.000
9.000
```

Light 1 ke judwa aur light 9 ke judwa ek doosre par asar nahi daalte. Strength 1 par bahar-rakha residual 1.5 hai, isliye error 2.25 hai.

## Samasya samjho

- Mean saari rows se, ek hi baar aata hai. Wo solve karne se pehle hatta hai aur har forecast mein wapas judta hai.
- Strength bahar rakhi rows se chuni jaati hai, par aakhri model saari rows se banta hai.
- Errors barabar hon to sabse badi strength jeetti hai, yaani zyada shaant curve.

> **Note:** Dekhi hui rows ka error sahi judge nahi hai. Strength ghatne par wo hamesha behtar hota jaata hai.

## Hal tak pahuncho

### Example 1: judwa paudhe, heights 1 aur 5

Do barabar rows, mean 3, isliye centred heights -2 aur 2 hain. Strength 1 par table [[2, 1], [1, 2]] hai aur uske inverse ke diagonal par 2/3 hai. α -2 aur 2 hai. Bahar-rakhe residuals -2 / (2/3) = -3 aur 3 hain. Seedhe: judwa mean se 2 / 2 = 1 upar forecast karta hai, aur -2 - 1 = -3.

**Kyun ye example?** Chhota aur lamba dono raaste haath se ho jaate hain aur barabar aate hain.

### Brute force

Har row aur strength ke liye naya system solve karo. 500 rows aur 20 strengths par ye size 499 ke 10,000 systems hain.

### Optimal

Row i ki height ki jagah uska bahar-rakha forecast rakho. Tab poora solution wahi bahar-rakha solution hai, α_i = 0 ke saath. Height ka badlaav hi residual hai, aur wo α_i ko G_ii gune apne aap se badalta hai. Isliye residual α_i / G_ii hai. K = V W Vᵀ ho to α aur G ka diagonal dono ko sirf 1 / (w + λ) chahiye, isliye har strength n² steps leti hai.

## Code likho

Input padho, `forecast_heights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + g n^2 + q n) hai aur extra space O(n^2 + q n) hai.

Aam galti: 1 / (1 + λ) ko inverse ka diagonal samajh lena. Ye sirf tab sahi hai jab saari rows ek doosre se door hon.

**Ek decomposition bata deta hai ki har row ke bina kya hota, har strength ke liye.**
