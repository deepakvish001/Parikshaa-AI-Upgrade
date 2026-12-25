## Samasya

**Ek plan doosre plans ko rakhe, sabke liye jawab de aur bina share kiye copy ho, ye kaise?**

```text
Input       Output
6           24 1
rect 2 3    12 1
group
add 2 1
widen 1 1
show 1
show 2
```

2 by 3 rectangle group mein copy hota hai. Plan 1 badh kar 3 by 4 hota hai, area ka do guna 24. Group ab bhi 12 dikhata hai.

## Samasya samjho

- `add` plan ko waisa rakhta hai jaisa wo abhi hai; baad ke badlaav group tak nahi pahunchte.
- `pieces` leaves ginta hai, seedhe members nahi.

> **Note:** group khud ko bhi add ho sakta hai, jisse wo dugna hota hai.

## Hal tak pahuncho

### Example 1: group ke andar group

1 by 2 rectangle banao aur group A mein do baar daalo. A ko group B mein daalo. B ka ek member hai par 2 pieces aur area ka do guna 8. B ko 1 se widen karo: uske rectangles 2 by 3 ho jaate hain aur B 24 dikhata hai, jabki A ab bhi 8 dikhata hai.

**Kyun ye example?** ginti ke liye recursion chahiye aur widen ke liye deep copy.

### Brute force

Tree bhool jao aur har plan ko pieces ki list rakho, har add par list copy karo. Numbers sahi aate hain, par groups ka har naya operation list par likhna padta hai, aur asli design nahi banta.

### Optimal

Leaves aur groups ka ek hi abstract base hai, isliye group ko jaanne ki zaroorat nahi ki members kya hain. Wo unhe `vector<unique_ptr<Shape>>` mein own karta hai aur har sawaal har member se poochta hai. `unique_ptr` copy nahi hota, isliye copy virtual `clone` se hoti hai: leaf apni copy deta hai aur group members ke clones se naya group banata hai. `add` pehle clone banata hai aur baad mein push karta hai, jisse group ko khud mein jodna safe rehta hai.

## Code likho

Ek `Group` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * p) hai aur extra space O(q * p) hai.

Aam galti: group aur uski copy ke beech member pointers share karna.

**Virtual `clone` base pointer se deep copy deta hai.**
