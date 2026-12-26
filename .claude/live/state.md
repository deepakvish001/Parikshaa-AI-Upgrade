# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/magical-franklin-advuqt`, on top of `14dbff7bb9bc92174416c4bc9d37fe855d32eec4`
- Session: `11e7528b-6ca3-5d25-b733-a748155ee24d`

## Uncommitted changes

```
M	packages/api/src/public-style.ts
M	packages/brand/src/learn-look.css
M	packages/console/src/tokens.test.ts
A	packages/web/public/art/arrays.webp
A	packages/web/public/art/b-100.webp
A	packages/web/public/art/b-30.webp
A	packages/web/public/art/b-50.webp
A	packages/web/public/art/b-7.webp
A	packages/web/public/art/b-contest.webp
A	packages/web/public/art/b-course.webp
A	packages/web/public/art/b-first.webp
A	packages/web/public/art/b-hard.webp
A	packages/web/public/art/b-potd.webp
A	packages/web/public/art/b-rate.webp
A	packages/web/public/art/bag.webp
A	packages/web/public/art/bits.webp
A	packages/web/public/art/book.webp
A	packages/web/public/art/books.webp
A	packages/web/public/art/bulb.webp
A	packages/web/public/art/c.webp
A	packages/web/public/art/cal30.webp
A	packages/web/public/art/chat.webp
A	packages/web/public/art/clock.webp
A	packages/web/public/art/cn.webp
A	packages/web/public/art/code.webp
A	packages/web/public/art/cp.webp
A	packages/web/public/art/cpp.webp
A	packages/web/public/art/dbms.webp
A	packages/web/public/art/design.webp
A	packages/web/public/art/dp.webp
A	packages/web/public/art/dsa-cpp.webp
A	packages/web/public/art/dsa-java.webp
A	packages/web/public/art/dsa-js.webp
A	packages/web/public/art/dsa-python.webp
A	packages/web/public/art/every.webp
A	packages/web/public/art/first.webp
A	packages/web/public/art/flame.webp
A	packages/web/public/art/gear.webp
A	packages/web/public/art/graph.webp
A	packages/web/public/art/greedy.webp
A	packages/web/public/art/hash.webp
A	packages/web/public/art/icpc.webp
A	packages/web/public/art/idcard.webp
A	packages/web/public/art/java.webp
A	packages/web/public/art/js.webp
A	packages/web/public/art/judge.webp
A	packages/web/public/art/l1.webp
A	packages/web/public/art/l2.webp
A	packages/web/public/art/l3.webp
A	packages/web/public/art/l4.webp
A	packages/web/public/art/lists.webp
A	packages/web/public/art/lock.webp
A	packages/web/public/art/math.webp
A	packages/web/public/art/medal.webp
A	packages/web/public/art/os.webp
A	packages/web/public/art/p150.webp
A	packages/web/public/art/p75.webp
A	packages/web/public/art/patterns.webp
A	packages/web/public/art/podium.webp
A	packages/web/public/art/prompt.webp
A	packages/web/public/art/python.webp
A	packages/web/public/art/recur.webp
A	packages/web/public/art/rocket.webp
A	packages/web/public/art/route.webp
A	packages/web/public/art/scene-desk.webp
A	packages/web/public/art/scene-first.webp
A	packages/web/public/art/scene-placed.webp
A	packages/web/public/art/search.webp
A	packages/web/public/art/signs.webp
A	packages/web/public/art/sql.webp
A	packages/web/public/art/stack.webp
A	packages/web/public/art/strings.webp
A	packages/web/public/art/target.webp
A	packages/web/public/art/tree.webp
A	packages/web/public/art/window.webp
M	packages/web/src/learn/LearnApp.test.tsx
M	packages/web/src/learn/LearnApp.tsx
M	packages/web/src/learn/learn.css
A	packages/web/src/learn/page-head.css
A	packages/web/src/learn/page-head.tsx
M	packages/web/src/learn/screens.ts
M	packages/web/src/learn/text.ts
```

## Task list (this session)

(none)

## Owner's latest message

This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Bash, MarkChapter, Read, ReadNotifications, SendUserFile, Skill, TaskStop, ToolSearch, WebSearch, WrapUp, Write, mcp__Hugging_Face__marker_only_not_a_tool_call, mcp__Picsart_Media_Studio__marker_only_not_a_tool_call, mcp__Product_Hunt__marker_only_not_a_tool_call, mcp__Vercel__marker_only_not_a_tool_call, mcp__claude-artifacts__get_artifact, mcp__claude-artifacts__guide, mcp__claude-artifacts__list_files, mcp__claude-artifacts__publish_files, mcp__claude-code-remote__send_later, mcp__claude-code-remote__subscribe_pr_activity</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent
Owner (GitHub `deepakvish001`, writes in Hinglish; **answer in Hinglish**, plain and short) wants the new premium UI for **Parikshaa Learn**. Mock-v6 is approved, logo locked = **Terminal P** (P whose shoulder is `>` and a green cursor `_`), mock hero has only the ICPC 3D. Product work was started on the owner's yes; logo everywhere (exam app, console, app icons) done on the owner's yes; home page done.

**Latest and current request (verbatim):** "jaise mock hai same exact clone karna hai samjhe pure complete webssite per apply kar do thik hai aur live karke do" → make the whole product website look **exactly like the mock** (every page, not only colours), and then **make it live**.

"Live" as found out: **production (www.parikshaa.org) does not exist yet** (no VM/Supabase project); only **staging.parikshaa.org** is live, and a merge to `main` auto-deploys pages (Vercel) and API (VM) there. After deploy the home page's new starter words need Actions → *Staging admin* → `landing-on`, site `demo`, dry_run unticked (workflow_dispatch from main). The user's "live karke do" authorises merging PR #186 to `main` once everything is done and CI is green (still no direct push to main, no force push). Tell the owner honestly that live = staging, production needs owner's machine/Supabase/domain decisions.

## 2. Key Technical Concepts
- Monorepo: `packages/web` (React 19 + Vite, Learn in `src/learn`), `packages/brand` (tokens, kit), `packages/console`, `packages/api` (Fastify; server-rendered outside pages), `packages/e2e` (Playwright). No Tailwind/shadcn. `docs/learn/DESIGN-SYSTEM.md` §0 = v6 truth.
- Learn's look: `packages/brand/src/learn-look.css`, scoped to `:root[data-look="v6"]` (LearnApp sets/removes the attribute) + `[data-theme="dark"]`; tone system `.ln-tone.ln-t-<tone>` gives `--tb`, `--tb2`, `--tx`, `--ts` (tones: blue violet teal green orange pink red gold slate sky).
- Guardrail tests: `packages/console/src/tokens.test.ts` (contrast 4.5:1 of all pairs/tones, dark re-valuing), `unslop.test.ts` (no glow/blur, radius only from tokens, letter-spacing only `--tracking-overline`/`--tracking-display` in learn-look.css and logo.css), stylelint (no l …

## Claude's latest messages (newest last)

Samajh gaya: har page bilkul mock jaisa, poori website par, aur phir live. Pehle dekhta hoon ki "live" yahan ka matlab kya hai (kahan deploy hota hai) aur kaun se pages mock se abhi alag hain.

---

Shell likhta hoon: mock ka upar wala bar, side menu ka kram, aur sheershak ka saajha hissa.

---

Exam, console aur bahar ke pages ki nayi tasveerein bhi aa gayi (Learn wali baad me dobara lagengi). Shell ka roop poora karta hoon.

---

Shell ke baad ka kaam: jo `.ln-avatar` rule galti se hata tha use wapas laata hoon, phir naye shell ko mock ke saath rakhkar dekhta hoon.

---

