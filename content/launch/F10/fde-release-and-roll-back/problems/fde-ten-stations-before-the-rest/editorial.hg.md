## Samasya

**Release abhi fail raha ho, tab har station ko batao ki aaj raat kaunsa version chalana hai.**

```text
Input
1
{"stations": [{"name": "Lake Road", "runs": "5.8.0", "model": 3, "lane": "early"}, {"name": "Fort Gate", "runs": "5.8.0", "model": 3, "lane": "careful"}, {"name": "Old Town", "runs": "5.8.0", "model": 1, "lane": "early"}], "releases": [{"version": "5.8.0", "percent": 100, "needs_model": 1, "state": "open"}, {"version": "5.9.0", "percent": 10, "needs_model": 2, "state": "open"}]}

Output
["5.9.0", "5.8.0", "5.8.0"]
```

10 percent par sirf early lane ko `5.9.0` pakka milta hai. Careful station wahin rehta hai, aur model 1 wala use chala nahi sakta.

## Samasya samjho

- Pause aur withdrawal alag hain: ek failna rokta hai, doosra version ko wapas bulata hai.
- Wapas jaane ke liye alag niyam nahi chahiye: withdrawn version hat jaata hai aur agla sabse naya ban jaata hai.
- `None` matlab kisi insaan ko dekhna hoga.

> **Note:** Careful station ko withdrawn version chhodna pade to wo do version peechhe bhi ja sakta hai, kyunki wo wahi leta hai jo sabke liye khula hai.

## Hal tak pahuncho

### Example 1: teen versions wala board

`6.2.0` 25 percent par open hai, `6.1.0` paused, `6.0.0` sabke liye. Bucket 40 wala normal station `6.0.0` chala raha hai: `6.2.0` nahi kehta hai kyunki 40, 25 se kam nahi, `6.1.0` paused hai, isliye wo `6.0.0` par rehta hai. 50 percent par wo `6.2.0` par chala jaata hai.

**Kyun ye example?** Ek hi shaam mein teen niyam lag jaate hain.

### Brute force

Board ko sort karo, naya pehle, aur ek ek release par niyam aazmao jab tak koi fit na ho. Sahi hai aur lagbhag utna hi tez.

### Optimal

Niyamon ko diye gaye kram mein ek function mein likho, har ek apne return ke saath. Haan wale versions jodo aur teen numbers se sabse bada lo.

## Code likho

Input padho, `version_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per station hai aur extra space O(1) hai.

Aam galti: Station kya chala raha hai, ye poochhne se pehle pause dekhna. Tab pause stations ko wapas bhej deta hai, jo kisi ne kaha hi nahi.

**"Chala sakta hai?" ko "sabse naya kaunsa?" se alag rakho, aur wapas jaana muft mein mil jaata hai.**
