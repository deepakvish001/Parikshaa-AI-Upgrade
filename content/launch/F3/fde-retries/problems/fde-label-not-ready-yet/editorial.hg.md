## Samasya

**Label ke liye badhte faasle par poochte raho, jab tak shabd aakhri na ho ya patience khatam na ho.**

```text
Input
1
{"first": 2, "top": 5, "patience": 60, "states": [["making", 13], ["ready", 0]]}

Output
{"answer": "ready", "asked": [0, 2, 6, 11, 16]}
```

Jawab `"making"` hi rehta hai, isliye waits 2, 4 badhte hain aur phir 5 par ruk jaate hain. Second 13 ke baad ka pehla sawaal 16 par hai.

## Samasya samjho

- Pehla sawaal second 0 par hai, kisi wait se pehle.
- `top` sabse lambe wait ko rokta hai, isliye taiyaar label zyada se zyada `top` second der se milta hai.
- Badla hua jawab wait ko wapas `first` kar deta hai, aur wahan se wo phir badhta hai.

> **Note:** Kai courier label taiyaar hone par tumhe khud call bhi kar sakte hain. Jab wo ye dete hon, to poochna sirf doosra plan hai.

## Hal tak pahuncho

### Example 1: ek label jo pehle line mein lagta hai

`first` 1, `top` 10, `patience` 9, hamesha `"queued"`. Sawaal 0, 1, 3 aur 7 par. Agla wait 8 hai, par sirf 2 second bache hain, isliye aakhri sawaal 9 par hai.

**Kyun ye example?** Ye chhota aakhri wait dikhata hai: packing wale ko jawab vaade ke second par milta hai, na pehle na baad mein.

### Brute force

Har second ki state ek list mein likho aur saare seconds par chalo, wait jitna lamba ho utna chup raho. Ye sahi hai, par jahan kuch sawaal kaafi hain wahan 2000 tak kadam lagte hain, aur asli program ko wo list dikhti bhi nahi.

### Optimal

Pichhla jawab aur agla wait yaad rakho. Har sawaal ke baad, shabd aakhri ho ya time na bacha ho to return karo. Jawab badla ho to wait ko `first` karo. Wait aur bache time mein se chhota sleep karo, phir wait ko `top` tak double karo.

## Code likho

Input padho, `wait_for_label` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(asks) per label hai aur extra space O(1) hai.

Aam galti: Jaise hi agla poora wait na aaye, wahin ruk jaana. Jo label un aakhri seconds mein bana, wo tab "taiyaar nahi" bataya jaata hai, aur koi doosra label maang leta hai.

**Wait badhao, use top par roko, aur ant wala sawaal kabhi mat chhodo.**
