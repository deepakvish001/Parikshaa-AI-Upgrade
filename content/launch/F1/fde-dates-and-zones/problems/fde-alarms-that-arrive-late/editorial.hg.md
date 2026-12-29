## Samasya

**Har crane ki ghadi kitni galat hai nikalo, uske time theek karo, aur bahut der ruke alarms batao.**

```text
Input
1
{"limit": 600, "alarms": [{"id": "A1", "crane": "TC-04", "made": "2026-05-04 23:55:00", "arrived": "2026-05-05 00:00:00"}, {"id": "A2", "crane": "TC-04", "made": "2026-05-05 01:00:00", "arrived": "2026-05-05 01:35:00"}]}

Output
{"late": ["A2"], "slow": {"TC-04": 300}, "times": ["2026-05-05 00:00:00", "2026-05-05 01:05:00"]}
```

Chhota gap, 5 minute, ghadi ka hai; doosra alarm 30 minute aur ruka.

## Samasya samjho

- Gap matlab ghadi ki galti plus rukne ka time.
- Fast ghadi se gap zero se kam aate hain, aur ye theek hai.
- Alarm apne rukne ke time se late hota hai, gap se nahi.

> **Note:** Jo ghadi dheere dheere aur khisakti ho, uske liye ye chhote hisson mein karo, ek ek din ka. Aur customer se kaho ki ghadiyan network se set karein.

## Hal tak pahuncho

### Example 1: school bus jiske tracker ki ghadi galat hai

Gap 95, 40 aur 41 second. Ghadi 40 second slow hai, aur rukne ke time 55, 0 aur 1 second. Limit 30 ho to sirf pehla late hai.

**Kyun ye example?** Average gap kareeb 59 hota, aur tab do messages banne se pehle pahunch jaate.

### Brute force

Crane ke har gap ko galti maankar uske har alarm par aazmao. 200 alarms ke liye ye 40000 test hain, jabki paas ek hi gap ho sakta hai.

### Optimal

Ek pass mein har crane ka sabse chhota gap rakho. Doosre pass mein har `made` mein wo galti jodo, aur gap minus galti ko `limit` se milao. Do pass chahiye, kyunki batane wala alarm sabse aakhri bhi ho sakta hai.

## Code likho

Input padho, `mend_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Average gap ko galti maan lena. Tab teen ghante ruka hua ek hi alarm us crane ke saare time khiska deta hai.

**Us message ko dhoondho jo ruka nahi: wahi ghadi dikhata hai.**
