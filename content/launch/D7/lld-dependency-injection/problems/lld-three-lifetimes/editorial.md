## Problem

**Give out parts so that each lives for the container, for one request or for one ask.**

```text
Input                   Output
8                       page#3(user#2(db#1))
put db single 0         page#4(user#2(db#1))
put user request 1 db   close user#2
put page fresh 1 user   done
open r1                 nothing
get r1 page
get r1 page
close r1
get r1 db
```

The page is fresh, so it is made twice, as 3 and 4. The user belongs to the request and stays 2. Closing r1 closes user 2, and after that the request answers with nothing.

## Understand The Problem

- The maker asks the request, not the container. So a need always finds the right request.
- The container keeps the rules and the single parts, and all its requests look at the same ones.
- A part is noted after its maker returns, so its needs stand before it in the list.

> **Note:** A lifetime is a decision of the wiring. The class of the part does not know it.

## Coming Up With The Solution

### Example 1: a request with a cart and a bill

The bill is asked for and needs the cart. Cart 1 is made, then bill 2. Closing calls bill 2 first and cart 1 second.

**Why this example?** While the bill is closing it may still use its cart, so the cart has to be the last.

### Brute force

Let each class hold itself in a static field or hand objects through many methods. The lifetime is then spread over the code, and nobody knows who closes what.

### Optimal

Write one `get`. It returns at once for fresh parts, and otherwise looks into one of two maps: the container's or the request's. The request walks its own parts backwards when it closes.

```text
   Container  ---- openRequest() ---->  Request
   put(name, lifetime, maker)           get(name), close()
      |                                    |
      | keeps                              | keeps, closes
      v                                    v
   makers, single parts                 request parts
                                        (a fresh part: nobody keeps it)
```

## Writing The Solution

Make one `Container`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for a get that makes m parts and the extra space is O(n) for the container and for each request.

Common mistake: Keeping request parts with the container. One request alone looks right; with two open, a customer sees the cart of another.

**A lifetime is only the answer to the question who keeps the object.**
