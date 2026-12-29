## Samasya

**Ek aisa design sudhaaro jo tumne nahi banaya, zyada se zyada teen numbers badal kar.**

```text
Input
2
{"views": 5600, "bookings": 400, "server_rps": 1000, "pages": 300, "fresh_s": 20, "read_ms": 5, "write_ms": 20, "core_conns": 10, "server_price": 20, "core_price": 1, "budget": 420, "design": {"servers": 8, "pool": 30, "cache_s": 0, "replicas": 2, "cores": 16}}
{"views": 5600, "bookings": 400, "server_rps": 1000, "pages": 300, "fresh_s": 20, "read_ms": 5, "write_ms": 20, "core_conns": 10, "server_price": 20, "core_price": 1, "budget": 420, "design": {"servers": 6, "pool": 30, "cache_s": 0, "replicas": 2, "cores": 16}}

Output
{"servers": 8, "pool": 2, "cache_s": 20, "replicas": 0, "cores": 16}
servers:ok connections:ok database:ok cost:ok changes:ok
null
no design
```

Pool, cache aur replicas badalte hain. Servers aur cores wahi rehte hain, chahe ab 13 cores kaafi hote: wo chautha badlaav hota.

## Samasya samjho

- Fail hoti zaroorat aksar ek se zyada numbers se theek ho sakti hai.
- Zyada hona bhi kami hai: faltu replicas wo paisa le leti hain jo kahin aur chahiye.
- Doguni cores wali machine chaar guna mehengi hai, isliye bahut reads ke liye kai chhoti machines behtar ho sakti hain.

> **Note:** Kam badlaav sach me maange jaate hain. Har ek ko test karna, chalu karna aur design likhne wali team ko samjhana padta hai.

## Hal tak pahuncho

### Example 1: ek aur server kya karta hai

Maan lo 5 ke pool wale 10 servers 50 connections kholte hain. Servers dugune karo to 100 khulte hain aur page reads bhi dugune hote hain, kyunki har cache alag bharta hai. Load sudharta hai, connections aur database bigadte hain.

**Kyun ye example?** Ek zaroorat ki marammat do aur tod sakti hai, isliye ek ke baad ek marammat gol gol ghoomti hai.

### Brute force

Teen numbers das tareekon se chuno aur unki saari values aazmao: ek handover ke liye laakhon design.

### Optimal

Har number ke liye wo values dhoondo jo aazmane layak hain. Badla hua cache utni der ka ho jitni allowed hai: isse sirf reads kam hote hain. Badla hua pool sabse chhota ho jo bookings utha le, aur badle hue cores sabse kam jo kaam aur connections utha lein; dono sirf bachat karte hain. Isliye in teeno ke do hi candidates hain, purani value aur sabse achhi nayi. Servers aur replicas dono taraf kheenchte hain, isliye unki saari values dekho: zyada se zyada 60 guna 9 guna 8 design. Badlaav gino aur teen ya kam wala sabse sasta rakho.

## Code likho

Input padho, `mend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(servers · replicas) hai aur extra space O(1) hai.

Aam galti: Pehle apna sabse achha design banana aur phir dekhna ki wo purane se kitna door hai. Teen badlaav wala sabse achha design aksar koi aur hota hai.

**Saunpe hue design me dekho ki kya achha chal raha hai, kyunki jo number tum nahi chhedte wo bachi hui mehnat hai.**
