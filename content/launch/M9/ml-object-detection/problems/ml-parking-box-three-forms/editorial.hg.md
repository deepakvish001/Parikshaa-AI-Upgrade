## Samasya

**Har box ko image tak kaat kar maange hue form mein likho, aur jin boxes ka kuch nahi bacha unhe flag karo.**

```text
Input                     Output
2                         0.0000 10.0000 30.0000 30.0000 1
2 centre corners 100 60   0.0000 0.0000 0.0000 0.0000 0
10 20 40 20               40.0000 15.0000 20.0000 10.0000 1
120 30 20 20
1 corners centre 50 40
30 10 70 20
```

Centre 10 aur width 40 wala box -10 se shuru hota hai. Image 0 se shuru hoti hai, isliye box 0 se 30 ban jaata hai. 110 se 130 wale box ke dono kinare 100 par aa jaate hain, isliye uski width 0 hai.

## Samasya samjho

- Wahi chaar numbers alag forms mein alag box batate hain.
- Clip karne se kinare khisakte hain, isliye width, height aur centre teeno badal jaate hain.
- Jo box image ko sirf bahar se chhoota hai uski width ya height 0 hai aur wo khaali hai.

> **Note:** Detection libraries ek form par sehmat nahi hain. Centre ko corner samajh lene par koi error nahi aata, bas boxes aadhi car door baithte hain.

## Hal tak pahuncho

### Example 1: daayein kinare par ek car

Image 50 chaudi aur 30 oonchi hai. `corner_size` form mein box 40, 5, 20, 10 hai. Uske kinare 40, 5, 60, 15 hain. Clip 60 ko 50 par lata hai. Nayi width 10 aur height 10 hai, isliye `centre` form 45, 10, 10, 10 hai.

**Kyun ye example?** Centre 50 se 45 par aa gaya, yaani purana centre rakha nahi ja sakta.

### Brute force

Saade numbers se ek ek box sambhalo. Steps utne hi hain, par har step Python ka dheema step hai.

### Optimal

Teen input forms aur teen output forms nau jode banate hain. Kinaron se hokar jao to sirf teen raaste andar aur teen bahar ke bachte hain. Columns lo, kinare nikalo, x kinaron ko width se aur y kinaron ko height se clip karo, phir size dobara nikalo. Flags dono size se bante hain.

## Code likho

Input padho, `convert_boxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf area jaanchna. Do negative size guna hokar positive number de dete hain.

**Kaam kinaron par karo, aur maanga hua form sabse ant mein likho.**
