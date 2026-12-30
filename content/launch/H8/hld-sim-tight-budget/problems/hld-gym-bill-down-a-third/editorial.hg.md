## Samasya

**Aaj ke design ka bill do tihaai tak lao, kam badlaav me aur bina koi vaada tode.**

```text
Input
2
{"busy_hours": 6, "busy_rate": 2000, "quiet_rate": 300, "server_rps": 500, "gb_a_day": 40, "kept_days": 100, "opens": 1000, "ages": [[0, 0], [7, 60], [30, 90]], "slow_percent": 40, "backup_days": 7, "lose_hours": 6, "server_hour": 5, "cold_gb": 1, "hot_gb": 6, "fetch": 2, "backup_price": 50, "now": {"busy_servers": 8, "quiet_servers": 8, "hot_days": 100, "backup_every": 6}, "max_changes": 2}
{"busy_hours": 6, "busy_rate": 2000, "quiet_rate": 300, "server_rps": 500, "gb_a_day": 10, "kept_days": 100, "opens": 1000, "ages": [[0, 0], [7, 60], [30, 90]], "slow_percent": 40, "backup_days": 7, "lose_hours": 6, "server_hour": 5, "cold_gb": 1, "hot_gb": 6, "fetch": 2, "backup_price": 50, "now": {"busy_servers": 8, "quiet_servers": 2, "hot_days": 100, "backup_every": 6}, "max_changes": 1}

Output
{"busy_servers": 8, "quiet_servers": 2, "hot_days": 7, "backup_every": 6}
door:ok photos:ok backups:ok changes:ok cost:ok
null
no design
```

Raat bhar chalte servers aur fast disk par purani photos hi fizool kharch hain; dono hat sakte hain.

## Samasya samjho

- Quiet ghante din ka zyada hissa hain, isliye raat ka khaali server peak wale se mehenga padta hai.
- Slow opens ka vaada bhi hai aur daam bhi.
- Backup kai din rakha jaata hai. Vaade se zyada baar lena sirf store bharta hai.

> **Note:** Aaj ka design apne vaade nibhata hai. Isliye har badlaav ek chalti cheez se shuru hota hai.

## Hal tak pahuncho

### Example 1: badlaav jo dikhne se kam bachata hai

Maan lo 20 din fast se slow disk par gaye aur 900 bache. Isi se 50 hazaar aur opens slow ho gaye, har hazaar ke 12: yaani 600. Asli bachat 300 hai, isliye shayad koi doosra number badalna behtar ho.

**Kyun ye example?** Price list me ek se zyada line hoti hai. Badlaav jo hataata hai uske saath wo bhi gino jo wo jodta hai.

### Brute force

Chaaron ranges aazmane ka matlab 200 crore se zyada design hai.

### Optimal

Har vaada design ke ek hisse ko dekhta hai, aur bill hisson ka jod hai. Isliye chaaron ko alag alag parakh sakte hain. Servers ke liye sabse achhi value wo sabse chhoti ginti hai jo ek server jaane par bhi load uthaye. Backup ke liye wo `lose_hours` hai. Photos ke liye `ages` ki har row aazmao, kyunki do rows ke beech ki value sirf mehengi hai. Phir chaaron bachat ko sort karo aur sabse badi `max_changes` lo. Agar wo kaafi nahi to kuch bhi kaafi nahi.

## Code likho

Input padho, `trim` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows of ages) hai aur extra space O(1) hai.

Aam galti: Jo pehli cheez khaali dikhe use kaat dena. Spare server bhi khaali dikhta hai, par wo us shaam ke liye hai jab doosra band ho jaaye.

**Kaatne se pehle har hisse se poocho ki wo kya vaada karta hai; jo kisi vaade ko nahi chahiye wahi fizool hai.**
