## Samasya

**Har wo gap p nikalo jiske liye mite nishaan aise bhare ja sakein ki har nishaan p jagah pehle wale ka ulta ho.**

```text
Input    Output
?.?-?.   4
         2 3 5 6
```

`?.?-?.` me pata nishaan 2 aur 4 jagah door hain. Gap 2, 3, 5 aur 6 kisi multiple par mana jodi nahi rakhte.

## Samasya samjho

- `?` dono me se koi bhi ban sakta hai, par sirf ek.
- Jagahein chains `i, i+p, i+2p` me bat jaati hain, aur chains ek doosre par asar nahi daalti.
- Jawab me saare sahi gaps hain.

> **Note:** Ek chain me nishaan baari baari badalte hain, to ek pata nishaan poori chain tay kar deta hai.

## Hal tak pahuncho

### Example 1: do door ke nishaan

`.?????.` aur gap 3 lo. Dono dot 6 jagah door hain, yaani 2 kadam. 2 kadam baad nishaan wapas wahi hota hai, to theek hai. Gap 2 par wo 3 kadam door hain, to alag hone chahiye, aur gap 2 fail hota hai.

**Kyun ye example?** Isse dikhta hai ki do nishaanon ke beech ke kadam odd hain ya even, asli baat yahi hai.

### Brute force

Har gap ke liye har chain par chalo. Zyadatar mite hue tape par ye lagbhag 5 billion steps hai.

### Optimal

Chain sahi tabhi bharti hai jab uske har do pata nishaan aapas me mel khaayein: odd kadam door hon to alag, even hon to barabar. To gap p kharab tabhi hai jab kisi multiple `k·p` par odd k ke saath barabar jodi ho, ya even k ke saath alag jodi. Dot aur dash ki do 0/1 arrays banao. Ek array ka doosri ulti array se product har distance ki jodiyaan ginta hai. Chaar products barabar aur alag jodiyaan de dete hain. Phir har p ke liye `p, 2p, 3p` par chalo, kul lagbhag n ln n steps.

## Code likho

Input padho, `echoGaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smudged-tape-answering-echo-ga-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: chain me sirf padosi check karna. Beech me dhabbe hon to takraav kai kadam door ke do nishaanon me hota hai.

**Har wildcard niyam ko mana distances me badlo, phir har period ko apne multiples dekhne do.**
