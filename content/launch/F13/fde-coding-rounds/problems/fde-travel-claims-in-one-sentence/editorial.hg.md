## Samasya

**Data ki tarah diye gaye rules padho, aur claim ka jawab sabse sakht bolne wale rule aur uske naam se do.**

```text
Input
1
{"rules": [{"name": "no bill", "then": "refuse", "all": [["bill", "missing"]]}, {"name": "by air", "then": "director", "all": [["by", "is", "air"]], "unless": [["team", "is", "medical"]]}, {"name": "air for the medical team", "then": "manager", "all": [["by", "is", "air"], ["team", "is", "medical"]]}, {"name": "small", "then": "pass", "all": [["rupees", "at most", 2000]], "unless": [["claims_this_week", "at least", 3]]}], "claims": [{"rupees": 450, "by": "bus", "team": "water", "claims_this_week": 1, "bill": "B-17"}, {"rupees": 1800, "by": "air", "team": "medical", "claims_this_week": 1, "bill": "B-18"}, {"rupees": 450, "by": "bus", "team": "water", "claims_this_week": 3, "bill": "B-19"}]}

Output
[{"answer": "pass", "because": ["small"]}, {"answer": "manager", "because": ["air for the medical team"]}, {"answer": "manager", "because": []}]
```

Sample 1 ki medical flight par do rules lagte hain: `small` use jaane deta, doosra use Ms. Hembrom ke paas bhejta hai. Zyada sakht wala jeetta hai.

## Samasya samjho

- `all` ko har condition chahiye, `unless` ko sirf ek.
- Missing field `missing` ko chhodkar har test ko jhootha bana deta hai.
- "Koi rule nahi bolta" bhi ek jawab hai: insaan dekhta hai.

> **Note:** Apne chaar rules customer ko wapas padhkar sunao. 3,000 rupaye ke bus safar ka kya hoga, ye Ms. Hembrom ne kabhi bataya hi nahi, aur interview ka sabse achha sawaal yahi hai.

## Hal tak pahuncho

### Example 1: rule "hawai safar aur team medical nahi", aur bina team ka claim

`by` `air` hai, isliye pehli condition sach hai. Team khaali hai. Kya wo "medical nahi" hai? Hume pata nahi. Rule chup rehta hai, aur koi nahi bolta, aur claim khaali `because` ke saath insaan ke paas jaata hai.

**Kyun ye example?** Program ka `!=` turant haan bol deta, aur ek khaali field faisla kar deti.

### Brute force

Chaaron answers ek ke baad ek poocho, pehle `refuse`, aur us answer wale saare rules dekho. Jis pehle group mein bolne wala rule mile wo jeetta hai. Rules chaar baar tak padhe jaate hain.

### Optimal

Ek chhota function batata hai ki condition sach hai ya nahi, aur wo missing field ko sabse pehle dekhta hai. Rule tab bolta hai jab `all` ki sab aur `unless` ki koi nahi sach ho. Ek chakkar mein bolne wale rules ke naam unke answer ke neeche jama karo, phir sabse sakht answer lo jiske naam hain.

## Code likho

Input padho, `decide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · c) for r rules with c conditions, for each claim hai aur extra space O(r) hai.

Aam galti: Rules ke order ko faisla karne dena. Ye tab tak chalta hai jab tak koi list ke ant mein naya rule na jode.

**Rules ko data rakho, engine ko chhota, aur har answer ko batane do ki kyun.**
