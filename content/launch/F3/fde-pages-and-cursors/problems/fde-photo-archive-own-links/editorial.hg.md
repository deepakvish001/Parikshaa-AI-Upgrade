## Samasya

**Archive ke apne links se pehle page se aakhri tak jao aur saare photo numbers jama karo.**

```text
Input
1
{"start": "/photos?district=Bhind", "pages": {"/photos?district=Bhind": {"photos": [311, 320], "links": [{"rel": "self", "href": "/photos?district=Bhind"}, {"rel": "next", "href": "/photos?district=Bhind&at=q81"}]}, "/photos?district=Bhind&at=q81": {"photos": [318], "links": [{"rel": "prev", "href": "/photos?district=Bhind"}]}}}

Output
{"asked": ["/photos?district=Bhind", "/photos?district=Bhind&at=q81"], "photos": [311, 320, 318]}
```

Pehla page agle page ka naam `at=q81` batata hai. Doosre page par `next` nahi hai, isliye uska photo 318 jodne ke baad loop khatam hota hai.

## Samasya samjho

- Link apne `rel` se pehchana jaata hai, list mein apni jagah se nahi.
- Bina photo wale page ke baad bhi agla page ho sakta hai.
- `links` gaayab ho sakta hai, aur `href` `null` ho sakta hai: dono ka matlab ant hai.

> **Note:** Server ke banaye addresses ka roop kisi bhi din badal sakta hai. Jo code unhe sirf follow karta hai use fark nahi padta.

## Hal tak pahuncho

### Example 1: teen pages jinmein beech wala khaali hai

Page A mein photo 5 aur 6 hain aur B ka link hai. B mein photo nahi, C ka link hai. C mein photo 9 hai aur sirf `prev` link. Teen calls se 5, 6 aur 9 milte hain.

**Kyun ye example?** Jo pehle khaali page par ruk jaata hai wo photo 9 kho deta hai aur use pata bhi nahi chalta.

### Brute force

Pehle har page ke links padho aur likho ki kiske baad kaun hai; phir un notes par chalo. Client ye nahi kar sakta, kyunki page ke baare mein use maangne ke baad hi pata chalta hai.

### Optimal

Agle page ka address yaad rakho. Use lao, photos jodo, address ko khaali karo, aur links mein `next` dhoondho. Mil jaaye to uska `href` naya address hai. Jab tak address hai, loop chalta hai.

## Code likho

Input padho, `photo_numbers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) calls per case, p pages hai aur extra space O(1) besides the answer hai.

Aam galti: Agla address khud banana, jaise page number mein 1 jodna. Ye tab tak chalta hai jab tak archive ek page chhod na de ya roop na badle.

**Raasta server ko pata hai: uska link follow karo aur apni taraf se kuch mat jodo.**
