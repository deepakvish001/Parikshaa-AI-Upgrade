## Problem

**Hide power, memory, disk and CPU behind `boot()`, and stop at the first one that fails.**

```text
Input         Output
6             lab1 power on
pc lab1 256   lab1 memory check
disk 1 mint   lab1 disk read 0
boot          lab1 disk read 1
boot          lab1 cpu run mint 512
shutdown      ready
shutdown      already
              lab1 cpu halt
              lab1 power off
              off
              refused
```

The main sector is empty, so the spare gives the system. The second boot finds the computer running. One shutdown works, the next is refused.

## Understand The Problem

- The answer of one part goes into the next: the system and the MB are handed to the CPU.
- The caller never sees sectors or MB, only one word.
- A failure after the power needs one more step: the power must go off.

> **Note:** The order is part of the facade's knowledge, and so is the way back.

## Coming Up With The Solution

### Example 1: a lab computer with a new disk

It needs 256 MB and has 512. The first boot reads sectors 0 and 1, finds nothing, switches off and says `no-disk`. Somebody stores a system in sector 0. The next boot reads only that sector, runs it and says `ready`.

**Why this example?** The same call fails first and works later, because it asks the parts every time.

### Brute force

Call every part, keep the answers and search them for the first bad one. The words come out right, but the disk is read on a computer without enough memory. With real parts, such a call can do harm.

### Optimal

`boot()` deals with the power and with being on already. A private method goes through memory, disk and CPU and returns at the first bad answer. Its word comes back to one single place, where the power is switched off if the word is not `ready`. A new part is one more step in the private method.

```text
  program -- boot(), shutDown() --> Computer (need, running)
                                      |
          1 on        2 check         | 3 read 0, maybe 1    4 run
        +-------------+---------------+----------+-------------+
        v             v                          v             v
      Power         Memory                     Disk           Cpu
      turnOn        check                      read           run
      turnOff                                                 halt

  a failure at 2, 3 or 4:  no later part, Power.turnOff()
```

## Writing The Solution

Make one `Computer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a boot and the extra space is O(1).

Common mistake: Writing `turnOff()` before each `return` of a failure. It works today, and the next part that somebody adds will forget it. Another trap is keeping the system of the last boot in a field.

**Leave at the first failure, and clean up in one place.**
