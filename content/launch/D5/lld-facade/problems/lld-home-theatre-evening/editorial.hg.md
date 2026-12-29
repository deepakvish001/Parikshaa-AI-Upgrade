## Samasya

**Ek call se film ki shaam shuru karo, aur use khatam karte waqt sirf apne badlaav ulte kram mein wapas lo.**

```text
Input          Output
5              red lights 10
hall red       red projector on
start sholay   red sound on
start lagaan   red play sholay
stop           started
stop           refused
               red player stop
               red sound off
               red projector off
               red lights 100
               stopped
               refused
```

Chaar kadam se shaam shuru hoti hai. Doosra start refuse hota hai. Stop kadam ulte chalata hai, aur doosre stop ko koi shaam nahi milti.

## Samasya samjho

- Player ko sound aur projector chahiye, isliye wo sabse pehle rukta hai.
- Jo machine pehle se on thi wo kisi aur ki hai, use nahi chhedte.
- Shaam chal rahi hai ya nahi, ye `start` aur `stop` ki calls batati hain, machine ka haal nahi.

> **Note:** Facade chaar objects aur ek niyam chhupata hai: jo aakhir mein chalu hua wo pehle band hota hai.

## Hal tak pahuncho

### Example 1: attic jisme projector pehle se on hai

Lights 60 par hain aur projector on hai. Start 10 tak dim karta hai, sirf sound on karta hai aur film chalata hai. Stop player rokta hai, sound band karta hai aur lights 60 par karta hai. Projector abhi bhi on hai.

**Kyun ye example?** Ek machine hamari hai aur ek nahi, isliye dono ko ek jaisa samajhne wala stop turant dikh jaata hai.

### Brute force

Sab band karo aur lights 100 par kar do. Chhota hai, aur us hall ke liye sahi hai jahan sab band tha. Par jo log projector pehle se chala rahe the, unse wo chheen leta hai.

### Optimal

Teen cheezein rakho: shaam chal rahi hai ya nahi, purana level, aur un machines ki list jo isi start ne on ki. Stop list ko peeche se chalta hai aur har machine se poochta hai ki wo abhi on hai ya nahi. Caller ko ye kuch jaanna nahi padta, aur har hall ka apna `HomeTheatre` hai, apni yaad ke saath.

```text
  program ---- start(film), stop() ----> HomeTheatre
                                         running, old level,
                                         machines switched on
                              +--------------+--------------+
                              |        |            |       |
                              v        v            v       v
                           Lights  projector      sound   Player
                           level     «Machine»  «Machine» play
                           dim       isOn, on, off        stop

  start: lights, projector, sound, player  -->
  stop:  <-- lights, projector, sound, player
```

## Code likho

Ek `HomeTheatre` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Shaam ka haal projector se padhna. Koi use haath se chalaye to start refuse ho jaata hai, ya doosra start purane level ko 10 se mita deta hai.

**Wo wapas karo jo tumne kiya, wo nahi jo tumhe mila tha.**
