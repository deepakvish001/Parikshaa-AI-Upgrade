## Samasya

**Bus booking desk chalao jisme waiting list me senior pehle hain, aur har command ka jawab do.**

```text
Input         Output
1 2 7         CONFIRMED 1 1
BOOK asha 0   WAITING 2 1
BOOK ravi 0   WAITING 3 1
BOOK om 1     3 om
AT 1          CANCELLED 1 MOVED 3 1
CANCEL 1      WAITING 1
STATUS 2      1 1 1
REPORT
```

Ek seat ticket 1 ko milti hai. Om senior hai, to Ravi se aage hai. Isliye ticket 1 cancel hone par seat ticket 3 ko milti hai, ticket 2 ko nahi.

## Samasya samjho

- Seat hamesha sabse chhote free number ki di jaati hai.
- Mana hui booking koi id nahi leti.
- Jagah ginte waqt saare waiting senior baaki logon se pehle aate hain.

> **Note:** Sirf aage se khaali hone wali queue aasaan hai. Yahan log beech se bhi jaate hain, aur koi bhi kabhi bhi apni jagah pooch sakta hai.

## Hal tak pahuncho

### Example 1: beech me ek cancel

Waiting ids 4, 6, 9 normal hain aur 7 senior. Order 7, 4, 6, 9 hai. 6 cancel ho to id 9 jagah 4 se 3 par aa jaati hai.

**Kyun ye example?** Isse dikhta hai ki ek cancel kai logon ki jagah badalta hai, to jagah store nahi kar sakte.

### Brute force

Waiting ids ke do arrays rakho, seniors aur baaki, dono id order me. Jagah array me khojkar milti hai, aur cancel us me se id hatata hai. Worst case me ye O(q^2) hai, lekin in limits par ye seedhe steps compiled languages me kaafi tez hain, to ye bhi sahi jawab hai. Interpreted language me ek-ek id check karte hue chalna bahut slow hai.

### Optimal

Line bahut lambi ho to ginti log time me honi chahiye. Ids time ke saath badhti hain, to group ke andar order id order hai. Seniors ka ek Fenwick tree aur baaki ka ek rakho, har waiting id par 1. Senior ki jagah id tak senior count hai; baaki log saare senior bhi jodte hain. k-va vyakti sahi tree me neeche utarkar milta hai. Seats ke liye: kabhi use na hui seats ka counter aur free hui seats ka min-heap, to `N` bahut bada ho sakta hai.

## Code likho

Ek `BusDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-bus-two-waiting-lines-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `N` seats ka array banana, ya cancel hue waiter ko ginti me chhod dena.

**Jab order id order ho, to queue ki jagah ginti kaafi hai.**
