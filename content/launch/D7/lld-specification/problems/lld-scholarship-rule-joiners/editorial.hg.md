## Samasya

**Chhote rules banao jo jud kar bade banein aur jinse ek hi tarah poochha jaaye.**

```text
Input                       Output
7                           yes poor near
least good marks 80
below poor income 200000
below near distance 5
not far near
all grant 3 good poor far
student 85 150000 12
check grant
```

85 kam se kam 80 hai, 150000 200000 se kam hai, aur 12 5 se kam nahi hai, isliye teeno hisse pass hote hain. Raaste mein `poor` aur `near` se poochha gaya.

## Samasya samjho

- Har rule ek hi sawaal ka jawab deta hai, `passes`. Bahar kisi ko jaanna nahi padta ki wo kisse bana hai.
- List ka kram maayne rakhta hai, kyunki poochhna jaldi ruk jaata hai.
- Rule ke paas koi student nahi hota. Student har sawaal ke saath aata hai.

> **Note:** Object ki tarah rakhe rule ko specification kehte hain. Unhe tree mein jodna composite pattern hai.

## Hal tak pahuncho

### Example 1: hostel ki seat

`AnyOf(far, AllOf(poor, good))` lo. Student paas rehta hai, gareeb hai aur marks achhe hain. `far` fail hota hai, isliye andar wale rule se poochha jaata hai. `poor` pass, `good` pass, to andar wala rule pass hai aur bahar wala bhi.

**Kyun ye example?** Bahar wale rule ne do hisson se poocha aur use pata bhi nahi chala ki ek ke apne hisse the.

### Brute force

Har scholarship ka ek function likho jo `&&` aur `||` se bhara ho. Ye tab tak chalta hai jab tak office khud apni screen par shartein jodna nahi chahta. Tab badalne ko code nahi, sirf data hai, aur function mein uski jagah nahi.

### Optimal

Saade rule aur jodne walon ko ek hi interface do. `AllOf` aur `AnyOf` list copy karte hain aur jawab pakka hone tak us par chalte hain; `Not` ek jawab ko ulta karta hai. Program ka `Below` bina badlav ke lag jaata hai, kyunki class kabhi poochhi nahi jaati.

```text
              «interface»
                 Rule  <---------------------+
           passes(student)                   |
      ^       ^       ^       ^       ^      | parts
      |       |       |       |       |      |
  AtLeast   AllOf   AnyOf    Not    Below    |
              |       |       |  (program's) |
              +-------+-------+--------------+
               0..*    0..*    1
```

## Code likho

Ek `AllOf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a check hai aur extra space O(r) hai.

Aam galti: Jo list mili usi ko rakh lena. Tab rule ke do maalik ho jaate hain, aur wo bina kisi call ke badal jaata hai.

**Jab do cheezein jodne se usi tarah ki cheez bane, tab tum jodte ja sakte ho.**
