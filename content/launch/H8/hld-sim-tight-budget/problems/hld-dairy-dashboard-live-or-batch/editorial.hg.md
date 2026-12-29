## Samasya

**Paanch features me se har ek ko mode do, phir wo workers lo jo sabko fresh rakhein, sabse kam kharch me.**

```text
Input
2
{"features": [{"events": 300, "scan_s": 60, "run_price": 1, "stale_min": 5, "exact": 0}, {"events": 900, "scan_s": 600, "run_price": 2, "stale_min": 20, "exact": 0}, {"events": 200, "scan_s": 300, "run_price": 2, "stale_min": 90, "exact": 0}, {"events": 100, "scan_s": 1200, "run_price": 5, "stale_min": 1500, "exact": 0}, {"events": 400, "scan_s": 1800, "run_price": 9, "stale_min": 2880, "exact": 1}], "worker_eps": 1000, "batch_price": 200, "live_price": 300, "stream_price": 400, "budget": 1240}
{"features": [{"events": 300, "scan_s": 60, "run_price": 1, "stale_min": 5, "exact": 0}, {"events": 900, "scan_s": 600, "run_price": 2, "stale_min": 20, "exact": 0}, {"events": 200, "scan_s": 300, "run_price": 2, "stale_min": 90, "exact": 0}, {"events": 100, "scan_s": 1200, "run_price": 5, "stale_min": 1500, "exact": 0}, {"events": 400, "scan_s": 1800, "run_price": 9, "stale_min": 2880, "exact": 1}], "worker_eps": 1000, "batch_price": 200, "live_price": 300, "stream_price": 400, "budget": 1200}

Output
{"f1": 0, "f2": 0, "f3": 0, "f4": 3, "f5": 3, "batch_workers": 1, "live_workers": 2}
fresh:ok done:ok live:ok exact:ok cost:ok
null
no design
```

Tank ko live hona hi hai. Stream ka paisa lag chuka, to doodh bhi live ho jaata hai, aur phir baaki ke liye akela ek batch worker kaafi hai.

## Samasya samjho

- Live ka paisa events se banta hai, batch ka runs se aur un workers se jo use samay par khatam karein.
- Saare batch runs aadhi raat ko milte hain, isliye din me ek baar wala job das minute wale job ko late kar sakta hai.
- Payment ruk sakta hai, par sahi hona chahiye. Ye batch chunne ki wajah hai, kamzori nahi.

> **Note:** Aadhi raat ka run din ka sabse bura pal hai. Baaki samay kam runs saath shuru hote hain.

## Hal tak pahuncho

### Example 1: padosi ka chhupa kharch

Maan lo 600 seconds ka run 60 wale se pehle aata hai, aur doosre feature ke paas period ke baad 5 minute bache hain. Wo 660 worker-seconds ke baad khatam hota hai, isliye 300 seconds me 3 workers chahiye. Akela hota to 1 kaafi tha.

**Kyun ye example?** Chhota feature bade ka intezaar karta hai, aur uska kharch extra workers me jaata hai. Bade ko ya chhote ko live kar do to ye intezaar khatam.

### Brute force

Saare plan aur workers ki saari jodiyan milkar 4 crore 10 lakh se zyada design hain.

### Optimal

Asli faisla modes ka hai, aur sirf 1024 plan hain. Jinme exact feature live ho ya period zyada lamba ho unhe hatao. Baaki har plan me batch features ko kram se dekho aur kaam jodte jao. Har ek `work / (60 * (stale_min - period))` workers maangta hai, aur `done` poore kaam ko sabse chhote period me maangta hai. Inme sabse bada, upar round karke, sabse kam workers hai jo tikte hain. Live workers sirf ek division se nikal aate hain.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(plans · features) hai aur extra space O(1) hai.

Aam galti: Har feature ke liye akele chunna. Stream, workers aur aadhi raat ki line sab saajhe hain, isliye paanch sabse saste faisle milkar sabse sasta plan nahi bante.

**Har feature se poocho ki uska number kitna purana chalega, phir paanchon ka daam ek saath lagao.**
