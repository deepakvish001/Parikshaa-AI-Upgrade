Tokens `1, 2, ..., n` ko aise order me lagao ki ab tak ke maximum ka jod theek `s` ho.

`n` passengers ke paas ye tokens hain, aur serve karne ka order tum tay karte ho. Har passenger ke baad board **ab tak serve hua sabse bada token** dikhata hai, to wo theek `n` baar number dikhata hai.

**Dikhaye gaye `n` numbers ka jod theek `s` hona chahiye.** Kai orders chalein to lexicographically sabse chhota do: jis pehli jagah do order alag hain, wahan chhota token jeetta hai.

Function `buildQueue(n, s)` likho (Python aur C me: `build_queue`) jo order lautaye. Koi order na chale to khaali list lautao (C me: `0` return karo).
